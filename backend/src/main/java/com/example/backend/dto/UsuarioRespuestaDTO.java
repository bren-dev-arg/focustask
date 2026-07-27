package com.example.backend.dto;

public class UsuarioRespuestaDTO {

    private Long idUsuario;

    private String nombre;

    private String apellido;

    private String email;

    private String rol;


    public UsuarioRespuestaDTO() {
    }


    public UsuarioRespuestaDTO(
            Long idUsuario,
            String nombre,
            String apellido,
            String email,
            String rol
    ) {

        this.idUsuario = idUsuario;
        this.nombre = nombre;
        this.apellido = apellido;
        this.email = email;
        this.rol = rol;

    }


    public Long getIdUsuario() {
        return idUsuario;
    }


    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
    }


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


    public String getEmail() {
        return email;
    }


    public void setEmail(String email) {
        this.email = email;
    }


    public String getRol() {
        return rol;
    }


    public void setRol(String rol) {
        this.rol = rol;
    }

}