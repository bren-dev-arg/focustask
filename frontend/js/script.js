
const loginButton = document.getElementById("login-button");
const registerLink = document.getElementById("register-link");


function loginBtn(){
     window.location.href = "iniciarSesion.html";
}

function redirectToRegister(e) {
    e.preventDefault();
    window.location.href = "registrarse.html";
}


loginButton.addEventListener("click",loginBtn);
registerLink.addEventListener("click",redirectToRegister)


