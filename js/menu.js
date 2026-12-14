let categories = ["Burgers", "Combos", "Sides", "Drinks", "Specials"];
let favoritesBox = document.getElementById("favorites");

function showMenu() {
  for (let c = 0; c < categories.length; c++) {
    let sectionList = document.getElementById(categories[c]);
    sectionList.innerHTML = "";

    for (let i = 0; i < menuItems.length; i++) {
      if (menuItems[i].category === categories[c]) {
        sectionList.innerHTML += makeMenuCard(menuItems[i]);
      }
    }

    if (sectionList.innerHTML === "") {
      sectionList.innerHTML = "<p class=\"KK\">Nothing here right now. Check back soon!</p>";
    }
  }
}

function makeMenuCard(item) {
  let image = item.image;
  let quantity = getQuantity(item.id);
  let button = `<button class="btn" onclick="addFromMenu(${item.id})">Add to Cart</button>`;

  if (image === undefined || image === "") {
    image = "images/logo_krustykrab.png";
  }
  if (item.available === false) {
    button = `<button class="btn" disabled>Sold Out</button>`;
  }
  else if (quantity > 0) {
    button = `
        <div class="qty-box">
          <button class="qty-btn" onclick="removeFromMenu(${item.id})">-</button>
          <span class="qty-number">${quantity}</span>
          <button class="qty-btn" onclick="addFromMenu(${item.id})">+</button>
        </div>`;
  }

  return `
    <div class="burger-BG">
      <img src="${image}" alt="${item.name}" class="burger-Style">
      <p>${item.name}</p>
      <p class="KK">${item.description}</p>
      <div class="buy">
        <h3 class="price">$${item.price.toFixed(2)}</h3>
        ${button}
      </div>
    </div>`;
}

function getQuantity(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      return cart[i].quantity;
    }
  }
  return 0;
}

function refreshCards() {
  if (favoritesBox !== null) {
    showFavorites();
  }
  else {
    showMenu();
  }
}

function addFromMenu(id) {
  addToCart(id);
  refreshCards();
}

function removeFromMenu(id) {
  decreaseQuantity(id);
  refreshCards();
}
