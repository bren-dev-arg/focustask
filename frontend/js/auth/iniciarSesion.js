import {
    validarInicioSesion
} from "../utils/validaciones.js";

import {
    iniciarSesion
} from "../services/usuarioService.js";

const formulario =
document.getElementById("formulario-login");

const inputEmail =
document.getElementById("correo-electronico");

const inputContrasena =
document.getElementById("clave-acceso");

const botonVolver =
document.getElementById("boton-volver");

const botonAlternar =
document.getElementById("alternarClave");

const iconoDerecho =
document.querySelector(".icono-derecho");

const errorEmail =
document.getElementById("error-email");

const errorContrasena =
document.getElementById("error-contrasena");

botonAlternar.addEventListener(
    "click",
    function () {

        if (inputContrasena.type === "password") {

            inputContrasena.type = "text";
            iconoDerecho.textContent = "visibility";

        } else {

            inputContrasena.type = "password";
            iconoDerecho.textContent = "visibility_off";

        }

    }
);

formulario.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        const email = inputEmail.value.trim();
        const contrasena = inputContrasena.value;

        errorEmail.textContent = "";
        errorContrasena.textContent = "";

        const error =
            validarInicioSesion(email, contrasena);

        if (error) {

            if (error.includes("email")) {
                errorEmail.textContent = error;
            }

            if (error.includes("contraseña")) {
                errorContrasena.textContent = error;
            }

            return;

        }

        try {

            const respuesta =
                await iniciarSesion(
                    email,
                    contrasena
                );

            localStorage.setItem(
                "idUsuario",
                respuesta.idUsuario
            );

            window.location.href =
                "../pages/PantallaPrincipal.html";

        } catch (error) {

            errorContrasena.textContent =
                error.message;

            errorContrasena.className =
                "mensaje-error";

            console.error(error);

        }

    }
);

botonVolver.addEventListener(
    "click",
    function () {

        window.location.href =
            "../pages/index.html";

    }
);