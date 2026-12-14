let managerEmail = "christianiscool@email.com";
let managerPassword = "krabby123";

let form = document.getElementById("login-form");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let showPassword = document.getElementById("show-password");
let loginMessage = document.getElementById("loginMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let email = emailInput.value.trim().toLowerCase();
  let password = passwordInput.value;

  if (email === "" || password === "") {
    loginMessage.textContent = "Please enter your email and password.";
    return;
  }

  if (email === managerEmail && password === managerPassword) {
    localStorage.setItem("managerLoggedIn", "true");
    window.location.href = "manager-dashboard.html";
  } else {
    localStorage.removeItem("managerLoggedIn");
    loginMessage.textContent = "Wrong email or password. Managers only!";
    passwordInput.value = "";
  }
});

showPassword.addEventListener("change", function () {
  if (showPassword.checked) {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});
