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

}


function obtenerDatosFormulario(){

    return {

        titulo:
        document.getElementById(
            "entradaTitulo"
        ).value.trim(),

        completada:false,

        idUsuario:Number(
            localStorage.getItem(
                "idUsuario"
            )
        ),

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

    console.log("ENTRO A GUARDAR");

    const tarea =
    obtenerDatosFormulario();

    console.log(tarea);


    const errorTitulo =
    validarTituloTarea(
        tarea.titulo
    );

    if(errorTitulo){

        alert(errorTitulo);

        return;

    }

    const errorCategoria =
    validarCategoria(
        tarea.idCategoria
    );

    if(errorCategoria){

        alert(errorCategoria);

        return;

    }

    const errorPrioridad =
    validarPrioridad(
        tarea.idPrioridad
    );

    if(errorPrioridad){

        alert(errorPrioridad);

        return;

    }

    const errorFecha =
    validarFecha(
        tarea.fechaLimite
    );

    if(errorFecha){

        alert(errorFecha);

        return;

    }

    try{

        await crearTarea(
            tarea
        );

        limpiarFormulario();

        await cargarTareas();

    }
    catch(error){

        console.error(error);

        alert(
            "No se pudo crear la tarea"
        );

    }

}


function limpiarFormulario(){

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


async function borrarTarea(id){

    if(
        !confirm(
            "¿Eliminar tarea?"
        )
    ){

        return;

    }

    try{

        await eliminarTarea(id);

        await cargarTareas();

    }
    catch(error){

        console.error(error);

    }

}


async function editarTarea(id){

    const tarea =
    tareas.find(
        t => t.idTarea == id
    );

    if(!tarea){

        return;

    }

    const titulo =
    prompt(
        "Título",
        tarea.titulo
    );

    if(
        titulo === null ||
        titulo.trim() === ""
    ){

        return;

    }

    const fecha =
    prompt(
        "Fecha (YYYY-MM-DD)",
        tarea.fechaLimite || ""
    );

    const categoria =
    prompt(
        "Categoría (1=Estudio,2=Trabajo,3=Salud,4=Personal)",
        tarea.categoria
        ? tarea.categoria.idCategoria
        : ""
    );

    const prioridad =
    prompt(
        "Prioridad (1=Alta,2=Media,3=Baja)",
        tarea.prioridad
        ? tarea.prioridad.idPrioridad
        : ""
    );

    try{

        await actualizarTarea(
            id,
            {
                titulo:
                titulo,

                fechaLimite:
                fecha || null,

                idCategoria:
                Number(categoria),

                idPrioridad:
                Number(prioridad)
            }
        );

        await cargarTareas();

    }
    catch(error){

        console.error(error);

        alert(
            "No se pudo actualizar la tarea"
        );

    }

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