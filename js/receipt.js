let receiptBox = document.getElementById("receipt");
let receiptNumberText = document.getElementById("receiptNumber");
let receiptNameText = document.getElementById("receiptName");
let receiptDateText = document.getElementById("receiptDate");
let receiptTypeText = document.getElementById("receiptType");
let receiptAddressLine = document.getElementById("receiptAddressLine");
let receiptAddressText = document.getElementById("receiptAddress");
let receiptTimeText = document.getElementById("receiptTime");
let receiptPaymentText = document.getElementById("receiptPayment");
let receiptItemsList = document.getElementById("receiptItems");
let receiptSubtotalText = document.getElementById("receiptSubtotal");
let receiptDiscountText = document.getElementById("receiptDiscount");
let receiptDeliveryText = document.getElementById("receiptDelivery");
let receiptTipText = document.getElementById("receiptTip");
let receiptTotalText = document.getElementById("receiptTotal");
let userNameText = document.getElementById("userName");
let loginLink = document.getElementById("loginLink");

let order = null;
let savedOrder = localStorage.getItem("krustyKrabOrder");
let currentUser = localStorage.getItem("currentUser");

if (savedOrder !== null) {
  order = JSON.parse(savedOrder);
}

function getEstimatedTime(orderType) {
  if (orderType === "Delivery") {
    return "30-45 minutes";
  }
  return "10-15 minutes";
}

function displayReceipt() {
  if (order === null) {
    receiptBox.innerHTML = "<h1>No order found</h1><p><a href='menu.html'>Go to the menu</a></p>";
    return;
  }

  let discount = 0;
  let orderType = "Pickup";
  let deliveryFee = 0;

  if (order.discount !== undefined) {
    discount = order.discount;
  }
  if (order.orderType !== undefined) {
    orderType = order.orderType;
  }
  if (order.deliveryFee !== undefined) {
    deliveryFee = order.deliveryFee;
  }

  if (order.orderNumber !== undefined) {
    receiptNumberText.textContent = order.orderNumber;
  }

  receiptNameText.textContent = order.customerName;
  receiptDateText.textContent = order.date;
  receiptTypeText.textContent = orderType;
  receiptTimeText.textContent = getEstimatedTime(orderType);
  receiptPaymentText.textContent = order.paymentMethod;

  if (order.paymentMethod === "Card" && order.cardLast4 !== undefined && order.cardLast4 !== "") {
    receiptPaymentText.textContent = "Card ending in " + order.cardLast4;
  }

  if (orderType === "Delivery") {
    receiptAddressText.textContent = order.address;
  }
  else {
    receiptAddressLine.style.display = "none";
  }

  receiptItemsList.innerHTML = "";
  for (let i = 0; i < order.items.length; i++) {
    let item = order.items[i];
    let itemTotal = item.price * item.quantity;
    receiptItemsList.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>$${itemTotal.toFixed(2)}</td>
      </tr>`;
  }

  receiptSubtotalText.textContent = order.subtotal.toFixed(2);
  receiptDiscountText.textContent = discount.toFixed(2);
  receiptDeliveryText.textContent = deliveryFee.toFixed(2);
  receiptTipText.textContent = order.tip.toFixed(2);
  receiptTotalText.textContent = order.total.toFixed(2);
}

function showUser() {
  if (currentUser !== null) {
    userNameText.textContent = "Hi, " + currentUser;
    userNameText.hidden = false;
    loginLink.textContent = "Log out";
  }
}

displayReceipt();
showUser();
