// Receipt page: shows the order that placeOrder() saved in localStorage.

// Read the saved order (it is text, so JSON.parse turns it back into an object)
let savedOrder = localStorage.getItem("krustyKrabOrder");
let order = null;
if (savedOrder !== null) {
  order = JSON.parse(savedOrder);
}

// Pickup is faster than delivery
function getEstimatedTime(orderType) {
  if (orderType === "Delivery") {
    return "30-45 minutes";
  }
  return "10-15 minutes";
}

function displayReceipt() {
  if (order === null) {
    document.getElementById("receipt").innerHTML =
      "<h1>No order found</h1><p><a href='menu.html'>Go to the menu</a></p>";
    return;
  }

  // Discount and order type come from promo codes and pickup/delivery (Orlando).
  // If they are not saved yet, we use 0 and "Pickup".
  let discount = 0;
  if (order.discount !== undefined) {
    discount = order.discount;
  }
  let orderType = "Pickup";
  if (order.orderType !== undefined) {
    orderType = order.orderType;
  }
  let date = new Date();
  if (order.date !== undefined) {
    date = new Date(order.date);
  }

  document.getElementById("receiptName").textContent = order.customerName;
  document.getElementById("receiptDate").textContent = date.toLocaleString();
  document.getElementById("receiptType").textContent = orderType;
  document.getElementById("receiptTime").textContent = getEstimatedTime(orderType);
  document.getElementById("receiptPayment").textContent = order.paymentMethod;

  // One table row for each item
  let receiptItems = document.getElementById("receiptItems");
  receiptItems.innerHTML = "";
  for (let i = 0; i < order.items.length; i++) {
    let item = order.items[i];
    let itemTotal = item.price * item.quantity;
    receiptItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>$${itemTotal.toFixed(2)}</td>
      </tr>`;
  }

  document.getElementById("receiptSubtotal").textContent = order.subtotal.toFixed(2);
  document.getElementById("receiptDiscount").textContent = discount.toFixed(2);
  document.getElementById("receiptTip").textContent = order.tip.toFixed(2);
  document.getElementById("receiptTotal").textContent = order.total.toFixed(2);
}

displayReceipt();
