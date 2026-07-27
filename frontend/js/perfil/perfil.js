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
    catch(error){

        console.error(
            "Error cargando perfil:",
            error
        );

    }

}




function mostrarUsuario(usuario){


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
){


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
        function(){


            input.value =
                usuarioActual[propiedad];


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

            input.addEventListener(
              "input",
               function(){

                input.classList.remove(
                 "input-error"
                 );

    }
);

        }
    );





    cancelar.addEventListener(
        "click",
        function(){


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

        }
    );





    guardar.addEventListener(
        "click",
        async function(){


            const nuevoValor =
                input.value.trim();



          if(!nuevoValor){

        input.classList.add("input-error");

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


            }
            catch(error){

                console.error(
                    "Error actualizando:",
                    error
                );


                alert(
                    error.message
                );

            }

        }
    );

}






function volverPantallaPrincipal(){

    window.location.href =
        "PantallaPrincipal.html";

}




function cerrarSesion(){

    cerrarSesionService();


    localStorage.removeItem(
        "idUsuario"
    );


    window.location.href =
        "index.html";

}