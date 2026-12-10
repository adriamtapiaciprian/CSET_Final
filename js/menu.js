function addFromMenu(id, button) {
  addToCart(id);

  button.textContent = "Added!";
  button.disabled = true;

  setTimeout(function () {
    button.textContent = "Add to Cart";
    button.disabled = false;
  }, 1000);
}
