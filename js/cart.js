let cart = [];

let savedCart = localStorage.getItem("krustyKrabCart");
if (savedCart !== null) {
  cart = JSON.parse(savedCart);
}

function saveCart() {
  localStorage.setItem("krustyKrabCart", JSON.stringify(cart));
  showCartCount();
}

function showCartCount() {
  let cartCount = document.getElementById("cartCount");
  if (cartCount !== null) {
    cartCount.textContent = "Cart · " + calculateTotalItem();
  }

  let floatingCount = document.getElementById("floatingCount");
  if (floatingCount !== null) {
    floatingCount.textContent = calculateTotalItem();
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

function decreaseQuantity(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      if (cart[i].quantity > 1) {
        cart[i].quantity--;
      } else {
        cart.splice(i, 1);
      }
      saveCart();
      return;
    }
  }
}

function displayCart() {
  let cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

for (let i = 0; i < cart.length; i++) {
  let itemTotal = cart[i].price * cart[i].quantity;
  let id = cart[i].id;
  let name = cart[i].name;
  let price = cart[i].price;
  let quantity = cart[i].quantity;

  cartItems.innerHTML += `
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
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("checkoutButton").disabled = true;
  } else {
    document.getElementById("checkoutButton").disabled = false;
  }

  document.getElementById("totalItems").textContent = calculateTotalItem();
  document.getElementById("subtotal").textContent = calculateSubtotal().toFixed(2);
}

function displayCheckout() {
  let orderItems = document.getElementById("orderItems");
  orderItems.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    let itemTotal = cart[i].price * cart[i].quantity;
    orderItems.innerHTML += `<p>${cart[i].name} x ${cart[i].quantity} - $${itemTotal.toFixed(2)}</p>`;
  }

  if (cart.length === 0) {
    orderItems.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("placeOrderButton").disabled = true;
  }

  document.getElementById("subtotal").textContent = calculateSubtotal().toFixed(2);
  calculateTotal();
}

function calculateTotal() {
  let tip = Number(document.getElementById("tip").value);
  if (tip < 0 || isNaN(tip) || !isFinite(tip)) {
    document.getElementById("message").textContent = "Please enter a valid tip.";
    document.getElementById("finalTotal").textContent = "--";
    return;
  }

  tip = Math.round(tip * 100) / 100;
  let total = calculateSubtotal() + tip;
  document.getElementById("message").textContent = "";
  document.getElementById("tipTotal").textContent = tip.toFixed(2);
  document.getElementById("finalTotal").textContent = total.toFixed(2);
  return total;
}

function placeOrder() {
  let customerName = document.getElementById("customerName").value.trim();
  let paymentMethod = document.getElementById("paymentMethod").value;
  let total = calculateTotal();

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  if (customerName === "") {
    alert("Please enter your name.");
    return;
  }
  if (paymentMethod === "") {
    alert("Please choose a payment method.");
    return;
  }
  if (total === undefined) {
    return;
  }

  let order = {
    customerName: customerName,
    items: cart,
    subtotal: calculateSubtotal(),
    tip: Math.round(Number(document.getElementById("tip").value) * 100) / 100,
    total: Math.round(total * 100) / 100,
    paymentMethod: paymentMethod,
    date: new Date().toLocaleString()
  };

  localStorage.setItem("krustyKrabOrder", JSON.stringify(order));
  cart = [];
  saveCart();
  document.getElementById("checkoutForm").style.display = "none";
  document.getElementById("confirmation").textContent = "Thank you! Your order has been placed.";

  window.location.href = "receipt.html";
}

showCartCount();
