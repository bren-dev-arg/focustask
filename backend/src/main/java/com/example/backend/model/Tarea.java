package com.example.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "tareas")
public class Tarea {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_tarea")
    private Long idTarea;


    @Column(nullable = false, length = 255)
    private String titulo;


    @Column(nullable = false)
    private Boolean completada = false;


    @Column(nullable = false)
    private Boolean eliminada = false;


    @Column(name = "fecha_limite")
    private LocalDate fechaLimite;



    @ManyToOne
    @JoinColumn(name = "id_usuario", nullable = false)
    private Usuario usuario;



    @ManyToOne
    @JoinColumn(name = "id_categoria", nullable = false)
    private Categoria categoria;



    @ManyToOne
    @JoinColumn(name = "id_prioridad", nullable = false)
    private Prioridad prioridad;



    public Tarea() {
    }


    public Tarea(String titulo, Boolean completada, LocalDate fechaLimite,
                 Usuario usuario, Categoria categoria, Prioridad prioridad) {

        this.titulo = titulo;
        this.completada = completada;
        this.eliminada = false;
        this.fechaLimite = fechaLimite;
        this.usuario = usuario;
        this.categoria = categoria;
        this.prioridad = prioridad;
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

    public Boolean getEliminada() {
        return eliminada;
    }

    public void setEliminada(Boolean eliminada) {
        this.eliminada = eliminada;
    }


    public LocalDate getFechaLimite() {
        return fechaLimite;
    }

    public void setFechaLimite(LocalDate fechaLimite) {
        this.fechaLimite = fechaLimite;
    }


    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }


    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }


    public Prioridad getPrioridad() {
        return prioridad;
    }

    public void setPrioridad(Prioridad prioridad) {
        this.prioridad = prioridad;
    }
}