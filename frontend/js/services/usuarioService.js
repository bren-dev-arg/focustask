const API_URL = "http://localhost:8080/api/usuarios";


function obtenerToken() {

    return localStorage.getItem(
        "token"
    );

}



function headersAuth() {

    return {

        "Content-Type": "application/json",

        "Authorization": 
            `Bearer ${obtenerToken()}`

    };

}



export async function registrarUsuario(usuario) {

    const respuesta =
        await fetch(
            `${API_URL}/registro`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body:
                    JSON.stringify(usuario)
            }
        );


    const texto =
        await respuesta.text();


    if (!respuesta.ok) {

        try {

            const datos =
                JSON.parse(texto);

            throw new Error(
                datos.mensaje || "Error al registrar usuario"
            );

        } catch (error) {

            if (error instanceof SyntaxError) {
                throw new Error(texto);
            }

            throw error;
        }
    }


    return JSON.parse(texto);
}



export async function iniciarSesion(
    email,
    contrasena
) {


    const respuesta =
        await fetch(
            `${API_URL}/login`,
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body:
                    JSON.stringify({

                        email,

                        contrasena

                    })

            }
        );



    if (!respuesta.ok) {


        const mensaje =
            await respuesta.text();


        throw new Error(
            mensaje
        );

    }



    const datos =
        await respuesta.json();



    localStorage.setItem(
        "token",
        datos.token
    );


    localStorage.setItem(
        "idUsuario",
        datos.idUsuario
    );



    return datos;

}





export async function obtenerPerfil() {


    const respuesta =
        await fetch(
            `${API_URL}/perfil`,
            {

                method: "GET",

                headers:
                    headersAuth()

            }
        );



    if (!respuesta.ok) {


        throw new Error(
            "Error obteniendo perfil"
        );

    }



    return await respuesta.json();

}





export async function actualizarPerfil(
    usuario
) {


    const respuesta =
        await fetch(
            `${API_URL}/perfil`,
            {

                method: "PUT",

                headers:
                    headersAuth(),


                body:
                    JSON.stringify(usuario)

            }
        );



    if (!respuesta.ok) {


        const mensaje =
            await respuesta.text();



        throw new Error(
            mensaje
        );

    }



    return await respuesta.json();

}





export function cerrarSesion() {


    localStorage.removeItem(
        "token"
    );


    localStorage.removeItem(
        "idUsuario"
    );

}