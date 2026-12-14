let form = document.getElementById("login-form");
let usernameInput = document.getElementById("username");
let passwordInput = document.getElementById("password");
let showPassword = document.getElementById("show-password");

localStorage.removeItem("currentUser");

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
    let password = passwordInput.value.trim();

    if (username === "" || password === "") {
        alert("Please enter your username or email and password.");
        return;
    }

    let match = null;
    for (let i = 0; i < users.length; i++) {
        let sameUsername = users[i].username.toLowerCase() === username.toLowerCase();
        let sameEmail = users[i].email === username.toLowerCase();
        if ((sameUsername === true || sameEmail === true) && users[i].password === password) {
            match = users[i];
        }
    }

    if (match !== null) {
        localStorage.setItem("currentUser", match.username);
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
