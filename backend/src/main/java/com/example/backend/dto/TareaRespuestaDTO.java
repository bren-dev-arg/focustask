package com.example.backend.dto;

import java.time.LocalDate;

public class TareaRespuestaDTO {

    private Long idTarea;

    private String titulo;

    private Boolean completada;

    private LocalDate fechaLimite;

    private CategoriaRespuestaDTO categoria;

    private PrioridadRespuestaDTO prioridad;


    public TareaRespuestaDTO() {
    }


    public Long getIdTarea() {
        return idTarea;
    }


    public void setIdTarea(Long idTarea) {
        this.idTarea = idTarea;
    }


    public String getTitulo() {
        return titulo;
    }


    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }


    public Boolean getCompletada() {
        return completada;
    }


    public void setCompletada(Boolean completada) {
        this.completada = completada;
    }


    public LocalDate getFechaLimite() {
        return fechaLimite;
    }


    public void setFechaLimite(LocalDate fechaLimite) {
        this.fechaLimite = fechaLimite;
    }


    public CategoriaRespuestaDTO getCategoria() {
        return categoria;
    }


    public void setCategoria(CategoriaRespuestaDTO categoria) {
        this.categoria = categoria;
    }


    public PrioridadRespuestaDTO getPrioridad() {
        return prioridad;
    }


    public void setPrioridad(PrioridadRespuestaDTO prioridad) {
        this.prioridad = prioridad;
    }

}