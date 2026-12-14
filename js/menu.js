let categories = ["Burgers", "Combos", "Sides", "Drinks", "Specials"];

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
  let button = `<button class="btn" onclick="addFromMenu(${item.id}, this)">Add to Cart</button>`;

  if (image === undefined || image === "") {
    image = "images/logo_krustykrab.png";
  }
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
