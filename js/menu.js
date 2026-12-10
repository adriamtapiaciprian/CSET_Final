// Menu page logic (Orlando): connect "Add to Cart" buttons to addToCart(id).
// Needs data.js (menuItems) and cart.js (addToCart) loaded first.

// Find the id of a product using its name (the name shown on the menu card)
function findIdByName(name) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].name === name) {
      return menuItems[i].id;
    }
  }
  return -1; // -1 means "not found"
}

// Give one button its click listener.
// It is its own function so each button keeps its own id.
function connectButton(button, id) {
  button.addEventListener("click", function () {
    addToCart(id);

    // Small message so the customer knows it worked
    button.textContent = "Added!";
    setTimeout(function () {
      button.textContent = "Add to Cart";
    }, 1000);
  });
}

// Go through every "Add to Cart" button on the page
function setupMenuButtons() {
  let buttons = document.querySelectorAll(".buy .btn");

  for (let i = 0; i < buttons.length; i++) {
    // The card is the box around the button. Its first <p> is the product name.
    let card = buttons[i].parentElement.parentElement;
    let name = card.querySelector("p").textContent.trim();
    let id = findIdByName(name);

    if (id === -1) {
      console.log("Not in menuItems (data.js): " + name);
      buttons[i].disabled = true;
    } else {
      connectButton(buttons[i], id);
    }
  }
}

setupMenuButtons();
