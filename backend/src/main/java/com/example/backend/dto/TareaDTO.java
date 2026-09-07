package com.example.backend.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.*;


public class TareaDTO {


    @NotBlank(message = "El titulo es obligatorio")
    @Size(min = 3, max = 255, message=  "El título debe tener entre 3 y 255 caracteres")
    @Pattern(regexp = "^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$",message = "El titulo debe contener solo letras")
    private String titulo;


    private LocalDate fechaLimite;


    @NotNull(message = "La categoría es obligatoria")
    @Positive(message = "La categoría seleccionada no es válida")
    private Long idCategoria;


    @NotNull(message = "La prioridad es obligatoria")
    @Positive(message = "La prioridad seleccionada no es válida")
    private Long idPrioridad;




    public TareaDTO() {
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