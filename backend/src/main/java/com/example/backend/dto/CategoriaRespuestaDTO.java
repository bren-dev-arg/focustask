package com.example.backend.dto;

public class CategoriaRespuestaDTO {

    private Long idCategoria;

    private String nombreCategoria;


    public CategoriaRespuestaDTO() {
    }


    public Long getIdCategoria() {
        return idCategoria;
    }


    public void setIdCategoria(Long idCategoria) {
        this.idCategoria = idCategoria;
    }


    public String getNombreCategoria() {
        return nombreCategoria;
    }


    public void setNombreCategoria(String nombreCategoria) {
        this.nombreCategoria = nombreCategoria;
    }

}