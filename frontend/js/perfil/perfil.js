import {
    obtenerPerfil
} from "../services/usuarioService.js";


document.addEventListener(
    "DOMContentLoaded",
    iniciarPerfil
);


async function iniciarPerfil(){

    configurarEventos();

    await cargarPerfil();

}


function configurarEventos(){

    const btnVolver =
    document.getElementById(
        "btnVolver"
    );

    const btnCerrarSesion =
    document.getElementById(
        "btnCerrarSesion"
    );


    btnVolver.addEventListener(
        "click",
        volverPantallaPrincipal
    );


    btnCerrarSesion.addEventListener(
        "click",
        cerrarSesion
    );

}


async function cargarPerfil(){

    const idUsuario =
    localStorage.getItem(
        "idUsuario"
    );

    if(!idUsuario){

        window.location.href =
        "index.html";

        return;

    }

    try{

        const usuario =
        await obtenerPerfil(
            idUsuario
        );

        mostrarUsuario(
            usuario
        );

    }
    catch(error){

        console.error(
            "Error cargando perfil:",
            error
        );

    }

}


function mostrarUsuario(usuario){

    const nombreUsuario =
    document.getElementById(
        "nombreUsuario"
    );

    const emailUsuario =
    document.getElementById(
        "emailUsuario"
    );

    const avatarPerfil =
    document.getElementById(
        "avatarPerfil"
    );


    nombreUsuario.textContent =
    usuario.nombre;


    emailUsuario.textContent =
    usuario.email;


    avatarPerfil.textContent =
    usuario.nombre
        .charAt(0)
        .toUpperCase();

}


function volverPantallaPrincipal(){

    window.location.href =
    "PantallaPrincipal.html";

}


function cerrarSesion(){

    localStorage.clear();

    window.location.href =
    "index.html";

}