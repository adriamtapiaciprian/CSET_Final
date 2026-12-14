let favoritesList = document.getElementById("favorites");

let favoriteIds = [1, 9, 17, 13];

function showFavorites() {
  favoritesList.innerHTML = "";

  for (let f = 0; f < favoriteIds.length; f++) {
    for (let i = 0; i < menuItems.length; i++) {
      if (menuItems[i].id === favoriteIds[f]) {
        favoritesList.innerHTML += makeMenuCard(menuItems[i]);
      }
    }
  }

  if (favoritesList.innerHTML === "") {
    favoritesList.innerHTML = "<p class=\"section-text\">Check out the full menu to see what's cooking!</p>";
  }
}

showFavorites();
