let addBtn = document.querySelector('.btn')

function addCart(btn) {
    const inCart = btn.classList.toggle('grey')
    btn.textContent = inCart ? "Remove from Cart" : "Add to Cart"

    //Get the existing cart, or start with an empty array if none exists
    let cart = JSON.parse(localStorage.getItem("cart")) || []

    const item = {
        name: btn.dataset.name,
        price: btn.dataset.price
    }

    cart.push(item)
    localStorage.setItem("cart", JSON.stringify(cart))
}

const cartList = document.getElementById("cart-list")

const savedCart = JSON.parse(localStorage.getItem("cart")) || []

savedCart.forEach(function (item) {
    const li = document.createElement("li")
    li.textContent = `${item.name} - ${item.price}`
    cartList.appendChild(li)
})

        // <ul id="cart-list"></ul>