package com.example.backend.dto;

import jakarta.validation.constraints.NotBlank;

public class UsuarioActualizarDTO {

    @NotBlank(message = "El nombre no puede estar vacío")
    private String nombre;


    @NotBlank(message = "El apellido no puede estar vacío")
    private String apellido;


    public String getNombre() {
        return nombre;
    }


    public void setNombre(String nombre) {
        this.nombre = nombre;
    }


    public String getApellido() {
        return apellido;
    }


    public void setApellido(String apellido) {
        this.apellido = apellido;
    }

}