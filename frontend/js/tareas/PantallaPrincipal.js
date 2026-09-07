import {
    obtenerTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea,
    completarTarea
} from "../services/tareaService.js";

import {
    obtenerPerfil
} from "../services/usuarioService.js";

import {
    mostrarTareas
} from "./tareaUI.js";

import {
    validarTituloTarea,
    validarCategoria,
    validarPrioridad,
    validarFecha
} from "../utils/validaciones.js";


let tareas = [];

let filtroActual = "todas";

let idTareaEditando = null;

let idTareaEliminar = null;


document.addEventListener(
    "DOMContentLoaded",
    iniciarPantalla
);


async function iniciarPantalla(){

    configurarFecha();

    configurarFormulario();

    configurarFiltros();

    configurarAvatar();

    configurarAcordeon();

    configurarEventosTareas();

    configurarModalEliminar();

    await cargarPerfilUsuario();

    await cargarTareas();

}


function configurarAvatar(){

    const avatar =
    document.getElementById(
        "avatarUsuario"
    );

    avatar.addEventListener(
        "click",
        function(){

            window.location.href =
            "perfil.html";

        }
    );

}


function configurarAcordeon(){

    const encabezado =
    document.getElementById(
        "formularioEncabezado"
    );

    const contenido =
    document.getElementById(
        "contenidoFormulario"
    );

    const flecha =
    document.getElementById(
        "flechaAcordeon"
    );

    encabezado.addEventListener(
        "click",
        function(){

            contenido.classList.toggle(
                "abierto"
            );

            flecha.classList.toggle(
                "rotada"
            );

        }
    );

}


async function cargarPerfilUsuario(){

    const idUsuario =
    localStorage.getItem(
        "idUsuario"
    );

    if(!idUsuario){

        return;

    }

    try{

        const usuario =
        await obtenerPerfil(
            idUsuario
        );

        document.getElementById(
            "avatarUsuario"
        ).textContent =
        usuario.nombre
        .charAt(0)
        .toUpperCase();

    }
    catch(error){

        console.error(error);

    }

}


async function cargarTareas(){

    try{

        tareas =
        await obtenerTareas();

        actualizarContadores();
        aplicarFiltro();

    }
    catch(error){

        console.error(error);

    }

}


function aplicarFiltro(){

    let resultado =
    tareas;

    if(
        filtroActual ===
        "pendientes"
    ){

        resultado =
        tareas.filter(
            tarea => !tarea.completada
        );

    }

    if(
        filtroActual ===
        "completadas"
    ){

        resultado =
        tareas.filter(
            tarea => tarea.completada
        );

    }

    mostrarTareas(
        resultado
    );

}

function actualizarContadores(){

    document.getElementById("contadorTodas").textContent =
    tareas.length;

    document.getElementById("contadorPendientes").textContent =
    tareas.filter(
        tarea => !tarea.completada
    ).length;

    document.getElementById("contadorCompletadas").textContent =
    tareas.filter(
        tarea => tarea.completada
    ).length;

}


function configurarFiltros(){

    const botones =
    document.querySelectorAll(
        ".btn-pestana"
    );

    botones.forEach(function(boton){

        boton.addEventListener(
            "click",
            function(){

                botones.forEach(
                    b => b.classList.remove(
                        "activo"
                    )
                );

                boton.classList.add(
                    "activo"
                );

                filtroActual =
                boton.dataset.filtro;

                aplicarFiltro();

            }
        );

    });

}


function configurarFormulario(){

    document.getElementById(
        "btnGuardar"
    ).addEventListener(
        "click",
        guardarTarea
    );

    document.getElementById(
        "btnCancelar"
    ).addEventListener(
        "click",
        cancelarEdicion
    );

}

function obtenerDatosFormulario(){

    return {

        titulo:
        document.getElementById(
            "entradaTitulo"
        ).value.trim(),

        completada:false,

        idCategoria:Number(
            document.getElementById(
                "categoria"
            ).value
        ),

        idPrioridad:Number(
            document.getElementById(
                "prioridad"
            ).value
        ),

        fechaLimite:
        document.getElementById(
            "vencimiento"
        ).value || null

    };

}


async function guardarTarea(){

    limpiarMensaje();

    const tarea =
    obtenerDatosFormulario();

    const errorTitulo =
    validarTituloTarea(
        tarea.titulo
    );

    if(errorTitulo){

        mostrarMensaje(errorTitulo, "error");

        return;

    }

    const errorCategoria =
    validarCategoria(
        tarea.idCategoria
    );

    if(errorCategoria){

       mostrarMensaje(errorCategoria, "error");

        return;

    }

    const errorPrioridad =
    validarPrioridad(
        tarea.idPrioridad
    );

    if(errorPrioridad){

       mostrarMensaje(errorPrioridad, "error");

        return;

    }

    const errorFecha =
    validarFecha(
        tarea.fechaLimite
    );

    if(errorFecha){

      mostrarMensaje(errorFecha, "error");

        return;

    }

    try{

        if(idTareaEditando){

            await actualizarTarea(

                idTareaEditando,

                {

                    titulo:
                    tarea.titulo,

                    fechaLimite:
                    tarea.fechaLimite,

                    idCategoria:
                    tarea.idCategoria,

                    idPrioridad:
                    tarea.idPrioridad

                }

            );

           cancelarEdicion();

        }
        else{

            await crearTarea(
                tarea
            );

        }

        limpiarFormulario();

        await cargarTareas();


    }
   catch(error){

    if(error.errores){

        const primerError =
            Object.values(error.errores)[0];

        mostrarMensaje(
            primerError || error.message,
            "error"
        );

        return;
    }

    mostrarMensaje(
        error.message,
        "error"
    );
}

}

function limpiarFormulario(){

    limpiarMensaje();

    document.getElementById(
        "entradaTitulo"
    ).value = "";

    document.getElementById(
        "categoria"
    ).value = "";

    document.getElementById(
        "prioridad"
    ).value = "";

    document.getElementById(
        "vencimiento"
    ).value = "";

}


async function cambiarEstadoTarea(id){

    try{

        const tarea =
        tareas.find(
            t => t.idTarea == id
        );

        await completarTarea(
            id,
            !tarea.completada
        );

        await cargarTareas();

       

    }
    catch(error){

        console.error(error);

    }

}


function borrarTarea(id){

    idTareaEliminar = id;

    document
        .getElementById("modalEliminar")
        .classList.add("abierto");

}


async function editarTarea(id){

    const tarea =
    tareas.find(
        t => t.idTarea == id
    );

    if(!tarea){

        return;

    }

    idTareaEditando = id;

    document.getElementById(
        "entradaTitulo"
    ).value =
    tarea.titulo;

    document.getElementById(
        "categoria"
    ).value =
    tarea.categoria.idCategoria;

    document.getElementById(
        "prioridad"
    ).value =
    tarea.prioridad.idPrioridad;

    document.getElementById(
        "vencimiento"
    ).value =
    tarea.fechaLimite || "";

    document.getElementById(
        "btnGuardar"
    ).textContent =
    "Actualizar tarea";

    document.getElementById(
        "btnCancelar"
    ).style.display =
    "inline-block";

    document.getElementById(
        "tituloFormulario"
    ).textContent =
    "Editar tarea";

    document.getElementById(
        "contenidoFormulario"
    ).classList.add(
        "abierto"
    );

    document.querySelector(
    ".formulario-tarea"
    ).scrollIntoView({

    behavior: "smooth"

});

}

function cancelarEdicion(){

    idTareaEditando = null;

    limpiarFormulario();

    document.getElementById(
        "btnGuardar"
    ).textContent =
    "Guardar tarea";

    document.getElementById(
        "btnCancelar"
    ).style.display =
    "none";

    document.getElementById(
        "tituloFormulario"
    ).textContent =
    "Agregar tarea";

}

function configurarEventosTareas(){

    document.addEventListener(
        "click",
        async function(event){

            const checkbox =
            event.target.closest(
                ".circulo-checkbox"
            );

            const eliminar =
            event.target.closest(
                ".eliminar"
            );

            const editar =
            event.target.closest(
                ".editar"
            );

            if(checkbox){

                await cambiarEstadoTarea(
                    checkbox.dataset.id
                );

            }

            if(eliminar){

                await borrarTarea(
                    eliminar.dataset.id
                );

            }

            if(editar){

                await editarTarea(
                    editar.dataset.id
                );

            }

        }
    );

}

function configurarModalEliminar(){

    const modal = document.getElementById("modalEliminar");

    document.getElementById("btnCancelarEliminar")
    .addEventListener("click", function(){

        modal.classList.remove("abierto");

        idTareaEliminar = null;

    });

    document.getElementById("btnConfirmarEliminar")
    .addEventListener("click", async function(){

        if(idTareaEliminar){

            try{

                await eliminarTarea(idTareaEliminar);

                modal.classList.remove("abierto");

                idTareaEliminar = null;

                await cargarTareas();

            }
            catch(error){

                console.error(error);

            }

        }

    });

}


function configurarFecha(){

    const hoy =
    new Date();

    document.getElementById(
        "fechaActual"
    ).textContent =
    hoy.toLocaleDateString(
        "es-AR",
        {
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
        }
    );

}


function mostrarMensaje(texto, tipo){

    const mensaje = document.getElementById("mensajeGeneral");

    mensaje.textContent = texto;

    mensaje.className = `mensaje-general mensaje-${tipo}`;

}


function limpiarMensaje(){

    const mensaje = document.getElementById("mensajeGeneral");

    mensaje.textContent = "";

    mensaje.className = "mensaje-general";

}