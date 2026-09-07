package com.example.backend.dto;

import jakarta.validation.constraints.NotNull;

public class EstadoTareaDTO {

    @NotNull(message = "El estado de la tarea es obligatorio")
    private Boolean completada;


    public EstadoTareaDTO() {
    }


    public Boolean getCompletada() {
        return completada;
    }


    public void setCompletada(Boolean completada) {
        this.completada = completada;
    }

}