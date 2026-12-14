let itemForm = document.getElementById("itemForm");
let formTitle = document.getElementById("formTitle");
let saveButton = document.getElementById("saveButton");
let formMessageText = document.getElementById("formMessage");
let itemTable = document.getElementById("itemTable");
let itemCountText = document.getElementById("itemCount");
let itemSearchInput = document.getElementById("itemSearch");
let itemNameInput = document.getElementById("itemName");
let itemPriceInput = document.getElementById("itemPrice");
let itemCategorySelect = document.getElementById("itemCategory");
let itemDescriptionInput = document.getElementById("itemDescription");
let itemImageInput = document.getElementById("itemImage");
let itemAvailableBox = document.getElementById("itemAvailable");

let editingId = null;

if (localStorage.getItem("managerLoggedIn") !== "true") {
  alert("Managers only! Please log in first.");
  window.location.href = "manager-login.html";
}

function showItems() {
  let search = itemSearchInput.value.trim().toLowerCase();
  itemTable.innerHTML = "";

  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].name.toLowerCase().includes(search) === false) {
      continue;
    }

    let status = "Available";
    let statusClass = "status-badge";
    if (menuItems[i].available === false) {
      status = "Sold Out";
      statusClass = "status-badge sold-out";
    }

    itemTable.innerHTML += `
      <tr>
        <td><div class="item-cell"><img src="${menuItems[i].image}" alt="" class="item-thumb"><span>${menuItems[i].name}</span></div></td>
        <td>${menuItems[i].category}</td>
        <td>$${menuItems[i].price.toFixed(2)}</td>
        <td><span class="${statusClass}">${status}</span></td>
        <td class="item-actions">
          <button class="small-btn" onclick="editItem(${menuItems[i].id})">Edit</button>
          <button class="small-btn delete-btn" onclick="deleteItem(${menuItems[i].id})">Delete</button>
        </td>
      </tr>`;
  }

  itemCountText.textContent = menuItems.length;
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
  itemAvailableBox.checked = true;
  editingId = null;
  formTitle.textContent = "Add a New Item";
  saveButton.textContent = "Add Item";
}

function saveItem(event) {
  event.preventDefault();

  let name = itemNameInput.value.trim();
  let price = Number(itemPriceInput.value);
  let category = itemCategorySelect.value;
  let description = itemDescriptionInput.value.trim();
  let image = itemImageInput.value.trim();
  let available = itemAvailableBox.checked;

  if (name === "") {
    formMessageText.textContent = "Please enter a name.";
    return;
  }
  else if (itemPriceInput.value === "" || isNaN(price) === true || price <= 0) {
    formMessageText.textContent = "Please enter a price bigger than 0.";
    return;
  }
  else if (category === "") {
    formMessageText.textContent = "Please choose a category.";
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
    formMessageText.textContent = name + " was added to the menu.";
  }
  else {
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
    formMessageText.textContent = name + " was updated.";
  }

  saveMenu();
  showItems();
  clearForm();
}

function editItem(id) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id) {
      itemNameInput.value = menuItems[i].name;
      itemPriceInput.value = menuItems[i].price;
      itemCategorySelect.value = menuItems[i].category;
      itemDescriptionInput.value = menuItems[i].description;
      itemImageInput.value = menuItems[i].image;
      itemAvailableBox.checked = menuItems[i].available;

      editingId = id;
      formTitle.textContent = "Edit " + menuItems[i].name;
      saveButton.textContent = "Save Changes";
      formMessageText.textContent = "";
      window.scrollTo(0, 0);
      return;
    }
  }
}

function deleteItem(id) {
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].id === id) {
      if (confirm("Delete " + menuItems[i].name + " from the menu?") === true) {
        let name = menuItems[i].name;
        menuItems.splice(i, 1);
        saveMenu();
        showItems();
        clearForm();
        formMessageText.textContent = name + " was deleted.";
      }
      return;
    }
  }
}

function cancelEdit() {
  clearForm();
  formMessageText.textContent = "";
}

function resetMenu() {
  if (confirm("Put the menu back to the original 22 items?") === true) {
    localStorage.removeItem("krustyKrabMenu");
    window.location.reload();
  }
}

function logout(event) {
  event.preventDefault();
  localStorage.removeItem("managerLoggedIn");
  window.location.href = "manager-login.html";
}

showItems();
