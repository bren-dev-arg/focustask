const API_URL ="http://localhost:8080/api/usuarios";



export async function registrarUsuario(usuario){

    const respuesta =
    await fetch(
        API_URL,
        {
            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify(
                usuario
            )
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



export async function iniciarSesion(
    email,
    contrasena
){

    const respuesta =
    await fetch(
        `${API_URL}/login`,
        {
            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

                email:
                email,

                contrasena:
                contrasena

            })

        }
    );


    if(!respuesta.ok){

        throw new Error(
            "Credenciales incorrectas"
        );

    }


    return await respuesta.json();

}



export async function obtenerPerfil(
    idUsuario
){

    const respuesta =
    await fetch(
        `${API_URL}/${idUsuario}`,
        {
            method: "GET",

            headers:{
                "Accept":
                "application/json"
            }
        }
    );


    if(!respuesta.ok){

        throw new Error(
            "Error obteniendo perfil"
        );

    }


    return await respuesta.json();

}



export async function actualizarPerfil(
    idUsuario,
    usuario
){

    const respuesta =
    await fetch(
        `${API_URL}/${idUsuario}`,
        {
            method: "PUT",

            headers:{
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify(
                usuario
            )
        }
    );


    if(!respuesta.ok){

        throw new Error(
            "Error actualizando perfil"
        );

    }


    return await respuesta.json();

}
