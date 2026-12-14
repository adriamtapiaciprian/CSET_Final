let usernameInput = document.getElementById("username");
let passwordInput = document.getElementById("password");
let showPasswordBox = document.getElementById("show-password");
let loginMessageText = document.getElementById("loginMessage");

let managerUsername = "christian";
let managerPassword = "12345";

function managerLogin(event) {
  event.preventDefault();

  let username = usernameInput.value.trim().toLowerCase();
  let password = passwordInput.value;

  if (username === "" || password === "") {
    loginMessageText.textContent = "Please enter your username and password.";
    return;
  }

  if (username === managerUsername && password === managerPassword) {
    localStorage.setItem("managerLoggedIn", "true");
    window.location.href = "manager-dashboard.html";
  }
  else {
    localStorage.removeItem("managerLoggedIn");
    loginMessageText.textContent = "Wrong username or password. Managers only!";
    passwordInput.value = "";
  }
}

function togglePassword() {
  if (showPasswordBox.checked === true) {
    passwordInput.type = "text";
  }
  else {
    passwordInput.type = "password";
  }
}
