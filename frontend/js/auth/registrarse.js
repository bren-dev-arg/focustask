import {
    validarNombre,
    validarApellido,
    validarEmail,
    validarContrasena,
    validarConfirmacionContrasena
} from "../utils/validaciones.js";

import {
    registrarUsuario,
    iniciarSesion
} from "../services/usuarioService.js";


const formulario =
document.getElementById("crear-cuenta-form");


const inputNombre =
document.getElementById("nombre");


const inputApellido =
document.getElementById("apellido");


const inputEmail =
document.getElementById("email");


const inputContrasena =
document.getElementById("contrasena");


const inputConfirmar =
document.getElementById("confirmar-contrasena");



const errorNombre =
document.getElementById("error-nombre");


const errorApellido =
document.getElementById("error-apellido");


const errorEmail =
document.getElementById("error-email");


const errorContrasena =
document.getElementById("error-contrasena");


const errorConfirmar =
document.getElementById("error-confirmar");



const botonVerPassword =
document.getElementById("verPassword");


const botonVerPassword2 =
document.getElementById("verPassword2");



const mensajeGeneral =
document.getElementById("mensaje-general");


const botonVolver =
document.querySelector(".boton-volver");



const iconoOjo =
document.querySelector(
    "#verPassword .material-symbols-rounded"
);


const iconoOjo2 =
document.querySelector(
    "#verPassword2 .material-symbols-rounded"
);



function limpiarErrores(){

    errorNombre.textContent = "";

    errorApellido.textContent = "";

    errorEmail.textContent = "";

    errorContrasena.textContent = "";

    errorConfirmar.textContent = "";

    mensajeGeneral.textContent = "";

}



function mostrarError(elemento, mensaje){

    elemento.textContent = mensaje;

}



function obtenerDatosFormulario(){

    return {

        nombre:
        inputNombre.value.trim(),


        apellido:
        inputApellido.value.trim(),


        email:
        inputEmail.value.trim(),


        contrasena:
        inputContrasena.value,


        confirmar:
        inputConfirmar.value

    };

}




function validarFormulario(datos){

    limpiarErrores();


    let valido = true;



    const errorNombreTexto =
        validarNombre(
            datos.nombre
        );


    if(errorNombreTexto){

        mostrarError(
            errorNombre,
            errorNombreTexto
        );

        valido = false;

    }



  const errorApellidoTexto =
    validarApellido(datos.apellido);

if(errorApellidoTexto){

    mostrarError(
        errorApellido,
        errorApellidoTexto
    );

    valido = false;

}



    const errorEmailTexto =
        validarEmail(
            datos.email
        );


    if(errorEmailTexto){

        mostrarError(
            errorEmail,
            errorEmailTexto
        );

        valido = false;

    }



    const errorPasswordTexto =
        validarContrasena(
            datos.contrasena
        );


    if(errorPasswordTexto){

        mostrarError(
            errorContrasena,
            errorPasswordTexto
        );

        valido = false;

    }



    const errorConfirmacionTexto =
        validarConfirmacionContrasena(
            datos.contrasena,
            datos.confirmar
        );


    if(errorConfirmacionTexto){

        mostrarError(
            errorConfirmar,
            errorConfirmacionTexto
        );

        valido = false;

    }



    return valido;

}




async function procesarRegistro(datos){

    try{


        await registrarUsuario({

            nombre:
            datos.nombre,


            apellido:
            datos.apellido,


            email:
            datos.email,


            contrasena:
            datos.contrasena

        });



        const respuesta =
            await iniciarSesion(

                datos.email,

                datos.contrasena

            );



        localStorage.setItem(
            "idUsuario",
            respuesta.idUsuario
        );



        window.location.href =
            "../pages/PantallaPrincipal.html";


    }
    catch(error){


        mensajeGeneral.textContent =
            error.message;


        mensajeGeneral.className =
            "mensaje-general mensaje-error-general";


        console.error(error);


    }

}





formulario.addEventListener(
    "submit",
    async function(event){


        event.preventDefault();



        const datosUsuario =
            obtenerDatosFormulario();



        if(
            validarFormulario(
                datosUsuario
            )
        ){

            await procesarRegistro(
                datosUsuario
            );

        }


    }
);





botonVerPassword.addEventListener(
    "click",
    function(){


        if(
            inputContrasena.type === "password"
        ){

            inputContrasena.type = "text";

            iconoOjo.textContent =
                "visibility";

        }
        else{

            inputContrasena.type = "password";

            iconoOjo.textContent =
                "visibility_off";

        }


    }
);






botonVerPassword2.addEventListener(
    "click",
    function(){


        if(
            inputConfirmar.type === "password"
        ){

            inputConfirmar.type = "text";

            iconoOjo2.textContent =
                "visibility";

        }
        else{

            inputConfirmar.type = "password";

            iconoOjo2.textContent =
                "visibility_off";

        }


    }
);






botonVolver.addEventListener(
    "click",
    function(){

        window.location.href =
            "index.html";

    }
);