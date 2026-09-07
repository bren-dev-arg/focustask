package com.example.backend.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.*;

public class TareaActualizarDTO {

    @NotBlank(message = "El titulo es obligatorio")
    @Size(min = 3, max = 255, message= "El titulo no puede superar los 255 caracteres")
    @Pattern(regexp = "^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$",message = "El titulo debe contener letras")
    private String titulo;

    @FutureOrPresent(message = "La fecha límite no puede ser anterior a hoy")
    private LocalDate fechaLimite;

    @NotNull
    @Positive(message = "La categoría seleccionada no es válida")
    private Long idCategoria;

    @NotNull
    @Positive(message = "La prioridad seleccionada no es válida")
    private Long idPrioridad;


    public TareaActualizarDTO() {
    }


    public String getTitulo() {
        return titulo;
    }


    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }


    public LocalDate getFechaLimite() {
        return fechaLimite;
    }


    public void setFechaLimite(LocalDate fechaLimite) {
        this.fechaLimite = fechaLimite;
    }


    public Long getIdCategoria() {
        return idCategoria;
    }


    public void setIdCategoria(Long idCategoria) {
        this.idCategoria = idCategoria;
    }


    public Long getIdPrioridad() {
        return idPrioridad;
    }


    public void setIdPrioridad(Long idPrioridad) {
        this.idPrioridad = idPrioridad;
    }

}