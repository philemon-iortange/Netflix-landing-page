const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = loginForm.querySelector('input[type="text"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;

    alert("Login demonstration successful!");

});