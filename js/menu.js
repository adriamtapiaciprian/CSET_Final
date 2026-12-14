function showMenu() {
  let categories = ["Burgers", "Combos", "Sides", "Drinks", "Specials"];

  for (let c = 0; c < categories.length; c++) {
    let section = document.getElementById(categories[c]);
    section.innerHTML = "";

    for (let i = 0; i < menuItems.length; i++) {
      if (menuItems[i].category === categories[c]) {
        section.innerHTML += makeMenuCard(menuItems[i]);
      }
    }

    if (section.innerHTML === "") {
      section.innerHTML = "<p class=\"KK\">Nothing here right now. Check back soon!</p>";
    }
  }
}

function makeMenuCard(item) {
  let image = item.image;
  if (image === undefined || image === "") {
    image = "images/logo_krustykrab.png";
  }

  let button = `<button class="btn" onclick="addFromMenu(${item.id}, this)">Add to Cart</button>`;
  if (item.available === false) {
    button = `<button class="btn" disabled>Sold Out</button>`;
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

function addFromMenu(id, button) {
  addToCart(id);

  button.textContent = "Added!";
  button.disabled = true;

  setTimeout(function () {
    button.textContent = "Add to Cart";
    button.disabled = false;
  }, 1000);
}
