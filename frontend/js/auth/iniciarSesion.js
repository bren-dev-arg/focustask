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

const iconoDerecho = document.querySelector( "#boton-password1 .material-symbols-rounded");

botonAlternar.addEventListener(
    "click",
    function(){

        if(
            inputContrasena.type ===
            "password"
        ){

            inputContrasena.type =
            "text";

            iconoDerecho.textContent =
            "visibility";

        }
        else{

            inputContrasena.type =
            "password";

            iconoDerecho.textContent =
            "visibility_off";

        }

    }
);



formulario.addEventListener(
    "submit",
    async function(event){

        event.preventDefault();

        const email = inputEmail.value.trim();

        const contrasena = inputContrasena.value;


        const error = validarInicioSesion(email,contrasena );

        if(error){

            alert(error);

            return;

        }


        try{

            const usuario = await iniciarSesion(  email, contrasena );

             localStorage.setItem( "idUsuario", usuario.idUsuario);
             
             window.location.href = "../pages/PantallaPrincipal.html";
        }
        catch(error){

           alert(error.message);

           console.error(error);
           
        }

    }
);



botonVolver.addEventListener(
    "click",
    function(){

        window.location.href =
        "../pages/index.html";

    }
);