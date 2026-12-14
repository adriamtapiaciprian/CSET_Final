let form = document.getElementById("login-form");
let usernameInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let showPassword = document.getElementById("show-password");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let username = usernameInput.value.trim();
    let password = passwordInput.value.trim();

    if (username === "" || password === "") {
        alert("Please enter your username and password.");
        return;
    }

    let match = false;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
            match = true;
        }
    }

    if (match === true) {
        window.location.href = "menu.html";
    }
    else {
        alert("Login Failed! Check username or password");
    }
});

showPassword.addEventListener("change", function() {
    if (showPassword.checked === true) {
        passwordInput.type = "text";
    }
    else {
        passwordInput.type = "password";
    }
});
