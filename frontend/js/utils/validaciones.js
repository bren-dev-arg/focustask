export function validarNombre(nombre){

    if(nombre.trim() === ""){

        return "El nombre es obligatorio";

    }

     if(nombre.trim().length < 3){

        return "Ingrese al menos 3 caracteres";

    }

    return "";

}



export function validarEmail(email){

    if(email.trim() === ""){

        return "El email es obligatorio";

    }

    const formatoEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!formatoEmail.test(email)){

        return "Ingrese un email válido";

    }

    return "";

}



export function validarContrasena(contrasena){

    if(contrasena.trim() === ""){

        return "La contraseña es obligatoria";

    }

    if(contrasena.length < 6){

        return "La contraseña debe tener al menos 6 caracteres";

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

    return "";

}



export function validarCategoria(idCategoria){

    if(
        idCategoria === "" ||
        idCategoria === null ||
        idCategoria === undefined
    ){

        return "Seleccione una categoría";

    }

    return "";

}



export function validarPrioridad(idPrioridad){

    if(
        idPrioridad === "" ||
        idPrioridad === null ||
        idPrioridad === undefined
    ){

        return "Seleccione una prioridad";

    }

    return "";

}



export function validarFecha(fecha){

    if(fecha === ""){

        return "";
    }

    const hoy = new Date();

    hoy.setHours(
        0,
        0,
        0,
        0
    );

    const fechaIngresada =
    new Date(fecha);

    if(fechaIngresada < hoy){

        return "La fecha no puede ser anterior al día actual";

    }

    return "";

}