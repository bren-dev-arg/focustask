const API_URL = "http://localhost:8080/api/tareas";

function obtenerToken() {
    return localStorage.getItem("token");
}

function headersAuth() {

    const token = obtenerToken();

    const headers = {
        "Content-Type": "application/json",
        "Accept": "application/json"
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    return headers;
}


async function manejarRespuestaError(respuesta) {

    const datos = await respuesta.json();

    const error = new Error(
        datos.mensaje || "Ocurrió un error"
    );

    error.estado = datos.estado;
    error.errores = datos.errores || {};

    throw error;
}


export async function obtenerTareas() {

    const respuesta = await fetch(
        API_URL,
        {
            method: "GET",
            headers: headersAuth()
        }
    );

    if (!respuesta.ok) {
        await manejarRespuestaError(respuesta);
    }

    return await respuesta.json();
}


export async function crearTarea(tarea) {

    const respuesta = await fetch(
        API_URL,
        {
            method: "POST",
            headers: headersAuth(),
            body: JSON.stringify(tarea)
        }
    );

    if (!respuesta.ok) {
        await manejarRespuestaError(respuesta);
    }

    return await respuesta.json();
}


export async function actualizarTarea(
    id,
    tarea
) {

    const respuesta = await fetch(
        `${API_URL}/${id}`,
        {
            method: "PUT",
            headers: headersAuth(),
            body: JSON.stringify(tarea)
        }
    );

    if (!respuesta.ok) {
        await manejarRespuestaError(respuesta);
    }

    return await respuesta.json();
}


export async function eliminarTarea(id) {

    const respuesta = await fetch(
        `${API_URL}/${id}`,
        {
            method: "DELETE",
            headers: headersAuth()
        }
    );

    if (!respuesta.ok) {
        await manejarRespuestaError(respuesta);
    }

    return true;
}


export async function completarTarea(
    id,
    completada
) {

    const respuesta = await fetch(
        `${API_URL}/${id}/estado`,
        {
            method: "PATCH",
            headers: headersAuth(),
            body: JSON.stringify({
                completada
            })
        }
    );

    if (!respuesta.ok) {
        await manejarRespuestaError(respuesta);
    }

    return await respuesta.json();
}