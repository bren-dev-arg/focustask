import {
    obtenerPerfil,
    actualizarPerfil,
    cerrarSesion as cerrarSesionService
} from "../services/usuarioService.js";


let usuarioActual = null;


document.addEventListener(
    "DOMContentLoaded",
    iniciarPerfil
);



async function iniciarPerfil() {

    configurarEventos();

    await cargarPerfil();

}



function configurarEventos() {


    document
        .getElementById("btnVolver")
        .addEventListener(
            "click",
            volverPantallaPrincipal
        );


    document
        .getElementById("btnCerrarSesion")
        .addEventListener(
            "click",
            cerrarSesion
        );


    configurarEdicion(
        "Nombre",
        "nombre"
    );


    configurarEdicion(
        "Apellido",
        "apellido"
    );

}



async function cargarPerfil() {

    try {

        usuarioActual =
            await obtenerPerfil();


        mostrarUsuario(
            usuarioActual
        );

    }
    catch(error) {

        console.error(
            "Error cargando perfil:",
            error
        );

    }

}




function mostrarUsuario(usuario) {


    document.getElementById(
        "avatarPerfil"
    ).textContent =
        usuario.nombre
            .charAt(0)
            .toUpperCase();



    document.getElementById(
        "nombreCompleto"
    ).textContent =
        `${usuario.nombre} ${usuario.apellido}`;



    document.getElementById(
        "emailUsuario"
    ).textContent =
        usuario.email;



    document.getElementById(
        "textoNombre"
    ).textContent =
        usuario.nombre;



    document.getElementById(
        "textoApellido"
    ).textContent =
        usuario.apellido;



    document.getElementById(
        "textoEmail"
    ).textContent =
        usuario.email;

}





function configurarEdicion(
    campoVisible,
    propiedad
) {


    const texto =
        document.getElementById(
            `texto${campoVisible}`
        );


    const input =
        document.getElementById(
            `input${campoVisible}`
        );


    const editar =
        document.getElementById(
            `editar${campoVisible}`
        );


    const guardar =
        document.getElementById(
            `guardar${campoVisible}`
        );


    const cancelar =
        document.getElementById(
            `cancelar${campoVisible}`
        );



    editar.addEventListener(
        "click",
        function() {


            input.value =
                usuarioActual[propiedad];


            limpiarError(input);


            texto.classList.add(
                "oculto"
            );


            input.classList.remove(
                "oculto"
            );


            editar.classList.add(
                "oculto"
            );


            guardar.classList.remove(
                "oculto"
            );


            cancelar.classList.remove(
                "oculto"
            );


            input.focus();

        }
    );



    input.addEventListener(
        "input",
        function() {

            limpiarError(input);

        }
    );



    cancelar.addEventListener(
        "click",
        function() {


            texto.classList.remove(
                "oculto"
            );


            input.classList.add(
                "oculto"
            );


            editar.classList.remove(
                "oculto"
            );


            guardar.classList.add(
                "oculto"
            );


            cancelar.classList.add(
                "oculto"
            );


            limpiarError(input);

        }
    );





    guardar.addEventListener(
        "click",
        async function() {


            const nuevoValor =
                input.value.trim();



            // Validación de campo vacío
            if (!nuevoValor) {

                mostrarError(
                    input,
                    `El ${propiedad} no puede estar vacío`
                );

                return;

            }



            // Validación de cantidad de caracteres
            if (
                nuevoValor.length < 3 ||
                nuevoValor.length > 50
            ) {

                mostrarError(
                    input,
                    `El ${propiedad} debe tener entre 3 y 50 caracteres`
                );

                return;

            }



            // Validación de letras, espacios, tildes y ñ
            const patron =
                /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;


            if (!patron.test(nuevoValor)) {

                mostrarError(
                    input,
                    `El ${propiedad} solo puede contener letras`
                );

                return;

            }



            const datos = {

                nombre:
                    usuarioActual.nombre,

                apellido:
                    usuarioActual.apellido

            };



            datos[propiedad] =
                nuevoValor;



            try {

                usuarioActual =
                    await actualizarPerfil(
                        datos
                    );


                mostrarUsuario(
                    usuarioActual
                );



                texto.classList.remove(
                    "oculto"
                );


                input.classList.add(
                    "oculto"
                );


                editar.classList.remove(
                    "oculto"
                );


                guardar.classList.add(
                    "oculto"
                );


                cancelar.classList.add(
                    "oculto"
                );


                limpiarError(input);

            }
            catch(error) {

                console.error(
                    "Error actualizando:",
                    error
                );


                mostrarError(
                    input,
                    error.message
                );

            }

        }
    );

}



function mostrarError(input, mensaje) {

    input.classList.add(
        "input-error"
    );


    const itemPerfil =
        input.closest(".item-perfil");


    let mensajeError =
        itemPerfil.querySelector(
            ".mensaje-error"
        );


    if (!mensajeError) {

        mensajeError =
            document.createElement(
                "small"
            );

        mensajeError.classList.add(
            "mensaje-error"
        );

        itemPerfil.appendChild(
            mensajeError
        );

    }


    mensajeError.textContent =
        mensaje;
}


function limpiarError(input) {

    input.classList.remove(
        "input-error"
    );


    const itemPerfil =
        input.closest(".item-perfil");


    const mensajeError =
        itemPerfil.querySelector(
            ".mensaje-error"
        );


    if (mensajeError) {

        mensajeError.remove();

    }

}


function volverPantallaPrincipal() {

    window.location.href =
        "PantallaPrincipal.html";

}




function cerrarSesion() {

    cerrarSesionService();


    window.location.href =
        "index.html";

}

