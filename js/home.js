function showFavorites() {
  let favoriteIds = [1, 9, 17, 13];
  let favorites = document.getElementById("favorites");
  favorites.innerHTML = "";

  for (let f = 0; f < favoriteIds.length; f++) {
    for (let i = 0; i < menuItems.length; i++) {
      if (menuItems[i].id === favoriteIds[f]) {
        favorites.innerHTML += makeMenuCard(menuItems[i]);
      }
    }
  }

  if (favorites.innerHTML === "") {
    favorites.innerHTML = "<p class=\"section-text\">Check out the full menu to see what's cooking!</p>";
  }
}

showFavorites();
