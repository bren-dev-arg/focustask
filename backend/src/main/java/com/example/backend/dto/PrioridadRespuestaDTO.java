package com.example.backend.dto;

public class PrioridadRespuestaDTO {

    private Long idPrioridad;

    private String nivel;


    public PrioridadRespuestaDTO() {
    }


    public Long getIdPrioridad() {
        return idPrioridad;
    }


    public void setIdPrioridad(Long idPrioridad) {
        this.idPrioridad = idPrioridad;
    }


    public String getNivel() {
        return nivel;
    }


    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

}