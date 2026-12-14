if (localStorage.getItem("managerLoggedIn") !== "true") {
  alert("Managers only! Please log in first.");
  window.location.href = "manager-login.html";
}

let editingId = null;

let itemForm = document.getElementById("itemForm");
let formTitle = document.getElementById("formTitle");
let saveButton = document.getElementById("saveButton");
let formMessage = document.getElementById("formMessage");

function showItems() {
  let itemTable = document.getElementById("itemTable");
  itemTable.innerHTML = "";

  for (let i = 0; i < menuItems.length; i++) {
    let status = "Available";
    if (menuItems[i].available === false) {
      status = "Sold Out";
    }

    itemTable.innerHTML += `
      <tr>
        <td>${menuItems[i].name}</td>
        <td>${menuItems[i].category}</td>
        <td>$${menuItems[i].price.toFixed(2)}</td>
        <td>${status}</td>
        <td>
          <button class="small-btn" onclick="editItem(${menuItems[i].id})">Edit</button>
          <button class="small-btn delete-btn" onclick="deleteItem(${menuItems[i].id})">Delete</button>
        </td>
      </tr>`;
  }

  document.getElementById("itemCount").textContent = menuItems.length;
}

function getNextId() {
  let biggestId = 0;
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id > biggestId) {
      biggestId = menuItems[i].id;
    }
  }
  return biggestId + 1;
}

function clearForm() {
  itemForm.reset();
  document.getElementById("itemAvailable").checked = true;
  editingId = null;
  formTitle.textContent = "Add a New Item";
  saveButton.textContent = "Add Item";
}

itemForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("itemName").value.trim();
  let price = Number(document.getElementById("itemPrice").value);
  let category = document.getElementById("itemCategory").value;
  let description = document.getElementById("itemDescription").value.trim();
  let image = document.getElementById("itemImage").value.trim();
  let available = document.getElementById("itemAvailable").checked;

  if (name === "") {
    formMessage.textContent = "Please enter a name.";
    return;
  }
  if (document.getElementById("itemPrice").value === "" || isNaN(price) || price <= 0) {
    formMessage.textContent = "Please enter a price bigger than 0.";
    return;
  }
  if (category === "") {
    formMessage.textContent = "Please choose a category.";
    return;
  }
  if (image === "") {
    image = "images/logo_krustykrab.png";
  }

  price = Math.round(price * 100) / 100;

  if (editingId === null) {
    let newItem = {
      available: available,
      category: category,
      id: getNextId(),
      price: price,
      name: name,
      image: image,
      description: description
    };
    menuItems.push(newItem);
    formMessage.textContent = name + " was added to the menu.";
  } else {
    for (let i = 0; i < menuItems.length; i++) {
      if (menuItems[i].id === editingId) {
        menuItems[i].name = name;
        menuItems[i].price = price;
        menuItems[i].category = category;
        menuItems[i].description = description;
        menuItems[i].image = image;
        menuItems[i].available = available;
      }
    }
    formMessage.textContent = name + " was updated.";
  }

  saveMenu();
  showItems();
  clearForm();
});

function editItem(id) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id) {
      document.getElementById("itemName").value = menuItems[i].name;
      document.getElementById("itemPrice").value = menuItems[i].price;
      document.getElementById("itemCategory").value = menuItems[i].category;
      document.getElementById("itemDescription").value = menuItems[i].description;
      document.getElementById("itemImage").value = menuItems[i].image;
      document.getElementById("itemAvailable").checked = menuItems[i].available;

      editingId = id;
      formTitle.textContent = "Edit " + menuItems[i].name;
      saveButton.textContent = "Save Changes";
      formMessage.textContent = "";
      window.scrollTo(0, 0);
      return;
    }
  }
}

function deleteItem(id) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id) {
      if (confirm("Delete " + menuItems[i].name + " from the menu?")) {
        let name = menuItems[i].name;
        menuItems.splice(i, 1);
        saveMenu();
        showItems();
        clearForm();
        formMessage.textContent = name + " was deleted.";
      }
      return;
    }
  }
}

document.getElementById("cancelButton").addEventListener("click", function () {
  clearForm();
  formMessage.textContent = "";
});

document.getElementById("resetButton").addEventListener("click", function () {
  if (confirm("Put the menu back to the original 22 items?")) {
    localStorage.removeItem("krustyKrabMenu");
    window.location.reload();
  }
});

document.getElementById("logoutLink").addEventListener("click", function (event) {
  event.preventDefault();
  localStorage.removeItem("managerLoggedIn");
  window.location.href = "manager-login.html";
});

showItems();
