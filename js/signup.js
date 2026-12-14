let form = document.getElementById("signin-form");
let usernameInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let showPassword = document.getElementById("show-password");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let username = usernameInput.value.trim();
    let password = passwordInput.value.trim();

    if (username === "") {
        alert("Please enter a username.");
        return;
    }
    else if (password === "") {
        alert("Please enter a password.");
        return;
    }

    let taken = false;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username) {
            taken = true;
        }
    }

    if (taken === true) {
        alert("Username already taken.");
    }
    else {
        users.push({ username: username, password: password });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Account Created");
        window.location.href = "index.html";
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
