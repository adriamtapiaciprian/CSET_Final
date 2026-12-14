let form = document.getElementById("signin-form");
let usernameInput = document.getElementById("username");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let showPassword = document.getElementById("show-password");

function saveDemoUser() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let found = false;

    for (let i = 0; i < users.length; i++) {
        if (users[i].username.toLowerCase() === "bob") {
            found = true;
        }
    }

    if (found === false) {
        users.push({ username: "bob", email: "bob@email.com", password: "12345" });
        localStorage.setItem("users", JSON.stringify(users));
    }
}

saveDemoUser();

form.addEventListener("submit", function(event) {
    event.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let username = usernameInput.value.trim();
    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value.trim();

    if (username === "") {
        alert("Please enter a username.");
        return;
    }
    else if (email.includes("@") === false || email.includes(".") === false) {
        alert("Please enter a valid email.");
        return;
    }
    else if (password === "") {
        alert("Please enter a password.");
        return;
    }

    let usernameTaken = false;
    let emailTaken = false;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username.toLowerCase() === username.toLowerCase()) {
            usernameTaken = true;
        }
        if (users[i].email === email) {
            emailTaken = true;
        }
    }

    if (usernameTaken === true) {
        alert("Username already taken.");
    }
    else if (emailTaken === true) {
        alert("That email already has an account.");
    }
    else {
        users.push({ username: username, email: email, password: password });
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
