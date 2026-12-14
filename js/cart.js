let cartCountText = document.getElementById("cartCount");
let floatingCountText = document.getElementById("floatingCount");
let cartItemsList = document.getElementById("cartItems");
let checkoutButton = document.getElementById("checkoutButton");
let totalItemsText = document.getElementById("totalItems");
let subtotalText = document.getElementById("subtotal");
let orderItemsList = document.getElementById("orderItems");
let placeOrderButton = document.getElementById("placeOrderButton");
let checkoutForm = document.getElementById("checkoutForm");
let confirmationText = document.getElementById("confirmation");
let customerNameInput = document.getElementById("customerName");
let paymentMethodSelect = document.getElementById("paymentMethod");
let cardBox = document.getElementById("cardBox");
let cardNameInput = document.getElementById("cardName");
let cardNumberInput = document.getElementById("cardNumber");
let cardExpiryInput = document.getElementById("cardExpiry");
let cardCvvInput = document.getElementById("cardCvv");
let deliveryRadio = document.getElementById("delivery");
let addressBox = document.getElementById("addressBox");
let addressInput = document.getElementById("address");
let promoCodeInput = document.getElementById("promoCode");
let promoMessageText = document.getElementById("promoMessage");
let tipInput = document.getElementById("tip");
let messageText = document.getElementById("message");
let discountText = document.getElementById("discountTotal");
let deliveryText = document.getElementById("deliveryTotal");
let tipText = document.getElementById("tipTotal");
let finalTotalText = document.getElementById("finalTotal");
let guestNoticeBox = document.getElementById("guestNotice");
let userNameText = document.getElementById("userName");
let loginLink = document.getElementById("loginLink");

let cart = [];
let promoCodes = [
  { code: "KRABBY10", percent: 10 },
  { code: "SPONGEBOB15", percent: 15 },
  { code: "PLANKTON20", percent: 20 },
  { code: "CHRISTIANTHEBEST", percent: 90 }
];
let discountPercent = 0;
let usedPromoCode = "";
let deliveryFee = 3.99;
let savedCart = localStorage.getItem("krustyKrabCart");
let currentUser = localStorage.getItem("currentUser");

if (savedCart !== null) {
  cart = JSON.parse(savedCart);
}

function saveCart() {
  localStorage.setItem("krustyKrabCart", JSON.stringify(cart));
  showCartCount();
}

function showCartCount() {
  if (cartCountText !== null) {
    cartCountText.textContent = "Cart · " + calculateTotalItem();
  }
  if (floatingCountText !== null) {
    floatingCountText.textContent = calculateTotalItem();
  }
}

function addToCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity++;
      saveCart();
      return;
    }
  }

  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id && menuItems[i].available === true) {
      let cartItem = {
        id: menuItems[i].id,
        name: menuItems[i].name,
        price: menuItems[i].price,
        quantity: 1
      };
      cart.push(cartItem);
      saveCart();
      return;
    }
  }
}

function removeFromCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      saveCart();
      return;
    }
  }
}

function decreaseQuantity(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      if (cart[i].quantity > 1) {
        cart[i].quantity--;
      }
      else {
        cart.splice(i, 1);
      }
      saveCart();
      return;
    }
  }
}

function calculateSubtotal() {
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    let itemTotal = cart[i].price * cart[i].quantity;
    subtotal = subtotal + itemTotal;
  }
  return subtotal;
}

function calculateTotalItem() {
  let totalItem = 0;
  for (let i = 0; i < cart.length; i++) {
    totalItem = totalItem + cart[i].quantity;
  }
  return totalItem;
}

function getItemImage(id) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id) {
      return menuItems[i].image;
    }
  }
  return "images/logo_krustykrab.png";
}

function displayCart() {
  cartItemsList.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    let itemTotal = cart[i].price * cart[i].quantity;
    let id = cart[i].id;
    let name = cart[i].name;
    let price = cart[i].price;
    let quantity = cart[i].quantity;

    cartItemsList.innerHTML += `
      <div class="cartItem">
        <img src="${getItemImage(id)}" alt="${name}" class="cart-thumb">
        <div class="cart-info">
          <h3>${name}</h3>
          <p>$${price.toFixed(2)} each</p>
          <button class="remove-btn" onclick="removeFromCart(${id}); displayCart()">Remove</button>
        </div>
        <div class="qty-box">
          <button class="qty-btn" onclick="decreaseQuantity(${id}); displayCart()">-</button>
          <span class="qty-number">${quantity}</span>
          <button class="qty-btn" onclick="addToCart(${id}); displayCart()">+</button>
        </div>
        <h3 class="price">$${itemTotal.toFixed(2)}</h3>
      </div>`;
  }

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p class=\"empty-cart\">Your cart is empty. <a href=\"menu.html\">Go to the menu</a></p>";
    checkoutButton.disabled = true;
  }
  else {
    checkoutButton.disabled = false;
  }

  totalItemsText.textContent = calculateTotalItem();
  subtotalText.textContent = calculateSubtotal().toFixed(2);
}

function displayCheckout() {
  orderItemsList.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    let itemTotal = cart[i].price * cart[i].quantity;
    orderItemsList.innerHTML += `<p>${cart[i].name} x ${cart[i].quantity} - $${itemTotal.toFixed(2)}</p>`;
  }

  if (cart.length === 0) {
    orderItemsList.innerHTML = "<p>Your cart is empty.</p>";
    placeOrderButton.disabled = true;
  }

  if (currentUser === null) {
    guestNoticeBox.hidden = false;
  }
  else {
    guestNoticeBox.hidden = true;
    customerNameInput.value = currentUser;
  }

  subtotalText.textContent = calculateSubtotal().toFixed(2);
  calculateTotal();
}

function applyPromo() {
  let code = promoCodeInput.value.trim().toUpperCase();

  discountPercent = 0;
  usedPromoCode = "";

  if (currentUser === null) {
    promoMessageText.textContent = "Promo codes are only for members. Create an account to use them!";
    calculateTotal();
    return;
  }

  if (code === "") {
    promoMessageText.textContent = "Please enter a promo code.";
    calculateTotal();
    return;
  }

  for (let i = 0; i < promoCodes.length; i++) {
    if (promoCodes[i].code === code) {
      discountPercent = promoCodes[i].percent;
      usedPromoCode = code;
    }
  }

  if (discountPercent > 0) {
    promoMessageText.textContent = code + " applied! You save " + discountPercent + "%.";
  }
  else {
    promoMessageText.textContent = "That promo code is not valid.";
  }

  calculateTotal();
}

function calculateDiscount() {
  let discount = calculateSubtotal() * discountPercent / 100;
  return Math.round(discount * 100) / 100;
}

function getOrderType() {
  if (deliveryRadio.checked === true) {
    return "Delivery";
  }
  return "Pickup";
}

function getDeliveryFee() {
  if (getOrderType() === "Delivery") {
    return deliveryFee;
  }
  return 0;
}

function toggleDelivery() {
  let cashAllowed = true;

  if (getOrderType() === "Delivery") {
    addressBox.style.display = "block";
    cashAllowed = false;
  }
  else {
    addressBox.style.display = "none";
  }

  for (let i = 0; i < paymentMethodSelect.options.length; i++) {
    if (paymentMethodSelect.options[i].value === "Cash") {
      if (cashAllowed === true) {
        paymentMethodSelect.options[i].disabled = false;
      }
      else {
        paymentMethodSelect.options[i].disabled = true;
      }
    }
  }

  if (cashAllowed === false && paymentMethodSelect.value === "Cash") {
    paymentMethodSelect.value = "Card";
  }

  toggleCard();

  calculateTotal();
}

function toggleCard() {
  if (paymentMethodSelect.value === "Card") {
    cardBox.hidden = false;
  }
  else {
    cardBox.hidden = true;
  }
}

function onlyNumbers(text) {
  let numbers = "0123456789";

  if (text === "") {
    return false;
  }

  for (let i = 0; i < text.length; i++) {
    if (numbers.includes(text[i]) === false) {
      return false;
    }
  }
  return true;
}

function checkCard() {
  let cardName = cardNameInput.value.trim();
  let cardNumber = cardNumberInput.value.replaceAll(" ", "");
  let expiry = cardExpiryInput.value.trim();
  let cvv = cardCvvInput.value.trim();
  let today = new Date();
  let thisMonth = today.getMonth() + 1;
  let thisYear = today.getFullYear();

  if (cardName === "") {
    alert("Please enter the name on the card.");
    return false;
  }
  else if (cardNumber.length !== 16 || onlyNumbers(cardNumber) === false) {
    alert("Card number must be 16 digits.");
    return false;
  }
  else if (expiry.length !== 5 || expiry[2] !== "/" || onlyNumbers(expiry.slice(0, 2)) === false || onlyNumbers(expiry.slice(3)) === false) {
    alert("Please enter the expiration date as MM/YY.");
    return false;
  }

  let month = Number(expiry.slice(0, 2));
  let year = Number(expiry.slice(3)) + 2000;

  if (month < 1 || month > 12) {
    alert("Please enter a valid month.");
    return false;
  }
  else if (year < thisYear || (year === thisYear && month < thisMonth)) {
    alert("This card is expired.");
    return false;
  }
  else if (cvv.length !== 3 || onlyNumbers(cvv) === false) {
    alert("CVV must be 3 digits.");
    return false;
  }

  return true;
}

function calculateTotal() {
  let tip = Number(tipInput.value);

  if (tip < 0 || isNaN(tip) === true) {
    messageText.textContent = "Please enter a valid tip.";
    finalTotalText.textContent = "--";
    return;
  }

  tip = Math.round(tip * 100) / 100;
  let discount = calculateDiscount();
  let fee = getDeliveryFee();
  let total = calculateSubtotal() - discount + fee + tip;

  messageText.textContent = "";
  discountText.textContent = discount.toFixed(2);
  deliveryText.textContent = fee.toFixed(2);
  tipText.textContent = tip.toFixed(2);
  finalTotalText.textContent = total.toFixed(2);
  return total;
}

function placeOrder() {
  let customerName = customerNameInput.value.trim();
  let paymentMethod = paymentMethodSelect.value;
  let orderType = getOrderType();
  let address = addressInput.value.trim();
  let total = calculateTotal();

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  else if (customerName === "") {
    alert("Please enter your name.");
    return;
  }
  else if (paymentMethod === "") {
    alert("Please choose a payment method.");
    return;
  }
  else if (orderType === "Delivery" && address.length < 5) {
    alert("Please enter your delivery address.");
    return;
  }
  else if (orderType === "Delivery" && paymentMethod === "Cash") {
    alert("Delivery orders can only be paid with card.");
    return;
  }
  else if (paymentMethod === "Card" && checkCard() === false) {
    return;
  }
  else if (total === undefined) {
    return;
  }

  if (orderType === "Pickup") {
    address = "";
  }

  let order = {
    orderNumber: Math.floor(Math.random() * 9000) + 1000,
    customerName: customerName,
    items: cart,
    subtotal: calculateSubtotal(),
    tip: Math.round(Number(tipInput.value) * 100) / 100,
    discount: calculateDiscount(),
    promoCode: usedPromoCode,
    orderType: orderType,
    address: address,
    deliveryFee: getDeliveryFee(),
    total: Math.round(total * 100) / 100,
    paymentMethod: paymentMethod,
    cardLast4: cardNumberInput.value.replaceAll(" ", "").slice(-4),
    date: new Date().toLocaleString()
  };

  localStorage.setItem("krustyKrabOrder", JSON.stringify(order));
  cart = [];
  saveCart();
  checkoutForm.style.display = "none";
  confirmationText.textContent = "Thank you! Your order has been placed.";

  window.location.href = "receipt.html";
}

function showUser() {
  if (currentUser !== null) {
    userNameText.textContent = "Hi, " + currentUser;
    userNameText.hidden = false;
    loginLink.textContent = "Log out";
  }
}

showCartCount();
showUser();
