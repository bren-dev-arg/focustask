export function validarNombre(nombre){

    if(nombre.trim() === ""){
        return "El nombre es obligatorio";
    }

    if(nombre.trim().length < 3){
        return "Ingrese al menos 3 caracteres";
    }

    if(nombre.trim().length > 50){
        return "El nombre no puede superar los 50 caracteres";
    }

    const formatoNombre =
        /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

    if(!formatoNombre.test(nombre)){
        return "El nombre solo puede contener letras";
    }

    return "";
}

export function validarApellido(apellido){

    if(apellido.trim() === ""){
        return "El apellido es obligatorio";
    }

    if(apellido.trim().length < 4){
        return "El apellido debe tener al menos 4 caracteres";
    }

    if(apellido.trim().length > 50){
        return "El apellido no puede superar los 50 caracteres";
    }

    const formatoApellido =
        /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

    if(!formatoApellido.test(apellido)){
        return "El apellido solo puede contener letras";
    }

    return "";
}

export function validarEmail(email){

    if(email.trim() === ""){
        return "El email es obligatorio";
    }

    if(email.length > 100){
        return "El email no puede superar los 100 caracteres";
    }

    const formatoEmail =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!formatoEmail.test(email)){
        return "Ingrese un email válido";
    }

    return "";
}



export function validarContrasena(contrasena){

    if(contrasena.trim() === ""){

        return "La contraseña es obligatoria";

    }

    if(contrasena.length < 8){

        return "La contraseña debe tener al menos 8 caracteres";

    }

    if(contrasena.length > 64){
    return "La contraseña no puede superar los 64 caracteres";
}

    if(contrasena.includes(" ")){

        return "La contraseña no puede contener espacios";

    }

    return "";

}


export function validarConfirmacionContrasena( contrasena, confirmacion){

    if(confirmacion.trim() === ""){

        return "Debe confirmar la contraseña";

    }

    if(contrasena !== confirmacion){

        return "Las contraseñas no coinciden";

    }

    return "";

}


export function validarInicioSesion(email, contrasena){

    if(email.trim() === ""){

        return "El email es obligatorio";

    }


    if(contrasena.trim() === ""){

        return "La contraseña es obligatoria";

    }


    return "";

}


export function validarTituloTarea(titulo){

    if(titulo.trim() === ""){

        return "Ingrese un título para la tarea";

    }

    if(titulo.trim().length < 3){

        return "La tarea debe tener al menos 3 caracteres";

    }

    if(titulo.length > 255){

        return "La tarea no puede superar 255 caracteres";

    }

    const formatoTitulo =
        /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

    if(!formatoTitulo.test(titulo)){

        return "El título debe contener solo letras";

    }

    return "";

}



export function validarCategoria(idCategoria){

    if(!idCategoria){

        return "Seleccione una categoría";

    }

    return "";

}


export function validarPrioridad(idPrioridad){

    if(!idPrioridad){

        return "Seleccione una prioridad";

    }

    return "";

}



export function validarFecha(fecha){

    if(!fecha){
        return "";
    }

    const hoy = new Date();

    const fechaSeleccionada =
        new Date(fecha + "T00:00:00");

    const fechaMaxima =
        new Date(hoy);

    fechaMaxima.setFullYear(
        fechaMaxima.getFullYear() + 1
    );

    hoy.setHours(0, 0, 0, 0);
    fechaMaxima.setHours(0, 0, 0, 0);

    if(fechaSeleccionada < hoy){

        return "La fecha no puede ser anterior al día actual";

    }

    if(fechaSeleccionada > fechaMaxima){

        return "La fecha no puede superar un año desde hoy";

    }

    return "";
}