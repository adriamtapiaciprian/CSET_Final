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
        <h3>${name}</h3>
        <p>Price: $${price.toFixed(2)}</p>

        <button onclick="decreaseQuantity(${id}); displayCart()">-</button>
        <span>${quantity}</span>
        <button onclick="addToCart(${id}); displayCart()">+</button>

        <p>Total: $${itemTotal.toFixed(2)}</p>
        <button onclick="removeFromCart(${id}); displayCart()">Remove</button>
      </div>`;
  }

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p>Your cart is empty.</p>";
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

  subtotalText.textContent = calculateSubtotal().toFixed(2);
  calculateTotal();
}

function applyPromo() {
  let code = promoCodeInput.value.trim().toUpperCase();

  discountPercent = 0;
  usedPromoCode = "";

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

  calculateTotal();
}

function calculateTotal() {
  let tip = Number(tipInput.value);

  if (tip < 0 || isNaN(tip) === true || isFinite(tip) === false) {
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
  else if (total === undefined) {
    return;
  }

  if (orderType === "Pickup") {
    address = "";
  }

  let order = {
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
    date: new Date().toLocaleString()
  };

  localStorage.setItem("krustyKrabOrder", JSON.stringify(order));
  cart = [];
  saveCart();
  checkoutForm.style.display = "none";
  confirmationText.textContent = "Thank you! Your order has been placed.";

  window.location.href = "receipt.html";
}

showCartCount();
