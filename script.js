let menuItems = [
  {
    available: true,
    category: "Burgers",
    id: 1,
    price: 6.99,
    name: "Krabby Patty",
    description: "A delicious Krabby Patty with lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Burgers",
    id: 2,
    price: 9.49,
    name: "Double Krabby Patty",
    description: "A delicious double Krabby Patty with lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Burgers",
    id: 3,
    price: 7.49,
    name: "Cheesy Krabby Patty",
    description: "A delicious cheesy Krabby Patty with lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Burgers",
    id: 4,
    price: 7.49,
    name: "Pickle Lover Patty",
    description: "A delicious Krabby Patty with extra pickles, lettuce, tomato, and special sauce"
  },
  {
    available: true,
    category: "Sides",
    id: 5,
    price: 3.49,
    name: "Kelp Fries",
    description: "A delicious side of crispy kelp fries"
  },
  {
    available: true,
    category: "Sides",
    id: 6,
    price: 3.99,
    name: "Coral Bits",
    description: "A delicious side of crispy coral bits"
  },
  {
    available: true,
    category: "Sides",
    id: 7,
    price: 5.49,
    name: "Seaweed Salad",
    description: "A delicious side of fresh seaweed salad"
  },
  {
    available: true,
    category: "Sides",
    id: 8,
    price: 4.49,
    name: "Barnacle Rings",
    description: "A delicious side of crispy barnacle rings"
  },
  {
    available: true,
    category: "Combos",
    id: 9,
    price: 11.99,
    name: "Krusty Combo",
    description: "Classic Krabby Patty, kelp fries, and a cold drink"
  },
  {
    available: true,
    category: "Combos",
    id: 10,
    price: 14.49,
    name: "Double Trouble Combo",
    description: "Double Krabby Patty, kelp fries, and a cold drink"
  },
  {
    available: true,
    category: "Combos",
    id: 11,
    price: 12.49,
    name: "First Mate Combo",
    description: "Classic Krabby Patty, barnacle rings, and a cold drink"
  },
  {
    available: true,
    category: "Combos",
    id: 12,
    price: 8.99,
    name: "Little Sailor Combo",
    description: "Mini Krabby Patty, small kelp fries, and juice"
  },
  {
    available: true,
    category: "Drinks",
    id: 13,
    price: 4.49,
    name: "Kelp Shake",
    description: "A creamy, refreshing kelp-flavored milkshake"
  },
  {
    available: true,
    category: "Drinks",
    id: 14,
    price: 2.99,
    name: "Jellyfish Juice",
    description: "A sweet and refreshing jellyfish-inspired fruit juice"
  },
  {
    available: true,
    category: "Drinks",
    id: 15,
    price: 2.99,
    name: "Ocean Fizz",
    description: "A refreshing sparkling soda with an ocean twist"
  },
  {
    available: true,
    category: "Drinks",
    id: 16,
    price: 3.49,
    name: "Lagoon Lemonade",
    description: "Fresh lemonade with a sweet tropical flavor"
  },
  {
    available: true,
    category: "Specials",
    id: 17,
    price: 5.99,
    name: "Loaded Kelp Fries",
    description: "Crispy kelp fries topped with melted cheese and special sauce"
  },
  {
    available: true,
    category: "Specials",
    id: 18,
    price: 10.49,
    name: "Captain's Double",
    description: "A double Krabby Patty loaded with cheese, pickles, and captain's special sauce"
  },
  {
    available: true,
    category: "Specials",
    id: 19,
    price: 6.49,
    name: "Coral Crunch Box",
    description: "A crunchy combination of coral bits, kelp fries, and dipping sauce"
  },
  {
    available: true,
    category: "Specials",
    id: 20,
    price: 7.99,
    name: "Bikini Bottom Bowl",
    description: "A delicious bowl of fresh seaweed, vegetables, and crispy Krabby Patty pieces"
  },
  {
    available: true,
    category: "Specials",
    id: 21,
    price: 4.99,
    name: "Krusty Dog",
    description: "A grilled hot dog topped with mustard, ketchup, and crispy onions"
  },
  {
    available: true,
    category: "Specials",
    id: 22,
    price: 10.49,
    name: "Krabby Pizza",
    description: "A cheesy pizza topped with Krabby Patty pieces and special sauce"
  }
];

// Shopping Cart
let cart = [];

// Load cart when changing pages
let savedCart = localStorage.getItem("krustyKrabCart");
if (savedCart !== null) {
  cart = JSON.parse(savedCart);
}

function saveCart() {
  localStorage.setItem("krustyKrabCart", JSON.stringify(cart));
}

// Add product to cart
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

// Display the cart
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

      <button onclick="decreaseQuantity(${id})">-</button>
      <span>${quantity}</span>
      <button onclick="addToCart(${id})">+</button>

      <p>Total: $${itemTotal.toFixed(2)}</p>
      <button onclick="removeFromCart(${id})">Remove</button>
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

// Checkout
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

// Optional tip
function calculateTotal() {
  let tip = Number(document.getElementById("tip").value);
  if (tip < 0 || isNaN(tip) || !isFinite(tip)) {
    document.getElementById("message").textContent = "Please enter a valid tip.";
    document.getElementById("finalTotal").textContent = "--";
    return;
  }

  // Round the tip to cents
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
    paymentMethod: paymentMethod
  };

  // Save order for the receipt in Week 4
  localStorage.setItem("krustyKrabOrder", JSON.stringify(order));
  cart = [];
  saveCart();
  document.getElementById("checkoutForm").style.display = "none";
  document.getElementById("confirmation").textContent = "Thank you! Your order has been placed.";
}
