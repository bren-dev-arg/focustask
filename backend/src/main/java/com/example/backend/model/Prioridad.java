package com.example.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "prioridades")
public class Prioridad {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_prioridad")
    private Long idPrioridad;


    @Column(nullable = false, length = 20)
    private String nivel;



    public Prioridad() {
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