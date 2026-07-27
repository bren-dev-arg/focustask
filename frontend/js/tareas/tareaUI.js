export function mostrarTareas(tareas){


    const contenedor =
    document.getElementById(
        "contenedorTareas"
    );


    const plantilla =
    document.getElementById(
        "plantillaTarea"
    );


    contenedor.innerHTML = "";



    if(tareas.length === 0){

        mostrarListaVacia();

        return;

    }




    tareas.forEach(

        function(tarea){


            const tarjeta =
            crearTarjetaTarea(
                tarea,
                plantilla
            );


            contenedor.appendChild(
                tarjeta
            );


        }

    );


}



function crearTarjetaTarea(
    tarea,
    plantilla
){


    const clon =
    plantilla.content.cloneNode(true);



    const tarjeta =
    clon.querySelector(
        ".tarjeta-tarea"
    );



    const titulo =
    clon.querySelector(
        ".titulo-tarea"
    );



    const categoria =
    clon.querySelector(
        ".categoria-tarea"
    );



    const prioridad =
    clon.querySelector(
        ".prioridad-tarea"
    );



    const fecha =
    clon.querySelector(
        ".fecha-tarea"
    );



    const checkbox =
    clon.querySelector(
        ".circulo-checkbox"
    );



    const botonEditar =
    clon.querySelector(
        ".editar"
    );



    const botonEliminar =
    clon.querySelector(
        ".eliminar"
    );





    titulo.textContent =
    tarea.titulo;



    categoria.textContent =
    tarea.categoria
    ?
    tarea.categoria.nombreCategoria
    :
    "";



    prioridad.textContent =
    tarea.prioridad
    ?
    tarea.prioridad.nivel
    :
    "";



if (tarea.fechaLimite) {
    fecha.textContent = tarea.fechaLimite;
} else {
    fecha.style.display = "none";
}





    if(tarea.categoria){


        categoria.classList.add(

            `etiqueta-${tarea.categoria.nombreCategoria}`

        );


    }







    if(tarea.prioridad){


        prioridad.classList.add(

            `prio-${tarea.prioridad.nivel}`

        );


    }





    if(tarea.completada){


        tarjeta.classList.add(

            "tarjeta-completada"

        );


        checkbox.textContent =
        "check_circle";


    }






    checkbox.dataset.id =
    tarea.idTarea;



    botonEditar.dataset.id =
    tarea.idTarea;



    botonEliminar.dataset.id =
    tarea.idTarea;







    return clon;


}






export function actualizarEstadoVisual(
    id,
    completada
){



    const tarjeta =
    document.querySelector(
        `[data-id="${id}"]`
    )
    ?.closest(
        ".tarjeta-tarea"
    );



    if(!tarjeta){

        return;

    }







    const icono =
    tarjeta.querySelector(
        ".circulo-checkbox"
    );







    if(completada){



        tarjeta.classList.add(

            "tarjeta-completada"

        );



        icono.textContent =
        "check_circle";



    }
    else{



        tarjeta.classList.remove(

            "tarjeta-completada"

        );



        icono.textContent =
        "radio_button_unchecked";


    }



}





export function mostrarListaVacia(){



    const contenedor =
    document.getElementById(
        "contenedorTareas"
    );



     contenedor.innerHTML = `
        <div class="estado-vacio">
            <img src="../assets/images/sin-tarea.png" alt="Sin tarea">
            <h3>No hay tareas todavía</h3>
            <p>Crea una tarea para comenzar</p>
        </div>
    `;
   
}



