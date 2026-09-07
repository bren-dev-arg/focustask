package com.example.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class LoginDTO {

    @NotBlank(message = "El email es obligatorio")
    @Email(message = "Ingrese un email válido")
    private String email;

    @NotBlank(message = "La contraseña es obligatoria")
    private String contrasena;


    public LoginDTO() {
    }


    public String getEmail() {
        return email;
    }


    public void setEmail(String email) {
        this.email = email;
    }


    public String getContrasena() {
        return contrasena;
    }


    public void setContrasena(String contrasena) {
        this.contrasena = contrasena;
    }

}