const API_URL = "http://localhost:8080/api/tareas";


export async function obtenerTareas(){

    const idUsuario = localStorage.getItem("idUsuario");

    const respuesta = await fetch(
        `${API_URL}?idUsuario=${idUsuario}`,
        {
            method: "GET",
            headers:{
                "Accept":"application/json"
            }
        }
    );

    if(!respuesta.ok){

        const mensaje = await respuesta.text();

        throw new Error(mensaje);

    }

    return await respuesta.json();

}



export async function crearTarea(tarea){


    const respuesta = await fetch(
        API_URL,
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json",
                "Accept":"application/json"
            },


            body: JSON.stringify(tarea)

        }
    );




    if(!respuesta.ok){

        const mensaje = await respuesta.text();

    throw new Error(
        mensaje
    );


    }

    return await respuesta.json();


}



export async function actualizarTarea( id, tarea){


    const respuesta = await fetch(

        `${API_URL}/${id}`,

        {

            method:"PUT",


            headers:{
                "Content-Type":"application/json",
                "Accept":"application/json"
            },


            body:JSON.stringify(tarea)

        }

    );



    if(!respuesta.ok){
   const mensaje = await respuesta.text();

    throw new Error(
        mensaje
    );


    }

 return await respuesta.json();


}



export async function eliminarTarea(id){


    const respuesta = await fetch(

        `${API_URL}/${id}`,

        {
            method:"DELETE"
        }

    );



    if(!respuesta.ok){

   const mensaje = await respuesta.text();

    throw new Error(
        mensaje
    );


    }


    return true;


}



export async function completarTarea( id, completada){

   const respuesta = await fetch(

        `${API_URL}/${id}/estado`,

        {

            method:"PATCH",

            headers:{
                "Content-Type":"application/json",
                "Accept":"application/json"
            },


            body:JSON.stringify({

                completada:
                completada

            })

        }

    );



    if(!respuesta.ok){
    
  const mensaje = await respuesta.text();

    throw new Error(
        mensaje
    );


    }


    return await respuesta.json();


}