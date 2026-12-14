let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let showPasswordBox = document.getElementById("show-password");
let loginMessageText = document.getElementById("loginMessage");

let managerEmail = "christianiscool@email.com";
let managerPassword = "krabby123";

function managerLogin(event) {
  event.preventDefault();

  let email = emailInput.value.trim().toLowerCase();
  let password = passwordInput.value;

  if (email === "" || password === "") {
    loginMessageText.textContent = "Please enter your email and password.";
    return;
  }

  if (email === managerEmail && password === managerPassword) {
    localStorage.setItem("managerLoggedIn", "true");
    window.location.href = "manager-dashboard.html";
  }
  else {
    localStorage.removeItem("managerLoggedIn");
    loginMessageText.textContent = "Wrong email or password. Managers only!";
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
