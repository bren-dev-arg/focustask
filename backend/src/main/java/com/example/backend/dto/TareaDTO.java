package com.example.backend.dto;

import java.time.LocalDate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TareaDTO {

    @NotBlank
    private String titulo;

    private Boolean completada;

    private LocalDate fechaLimite;

    @NotNull
    private Long idUsuario;

    @NotNull
    private Long idCategoria;

    @NotNull
    private Long idPrioridad;


    public TareaDTO() {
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


    public Long getIdUsuario() {
        return idUsuario;
    }


    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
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