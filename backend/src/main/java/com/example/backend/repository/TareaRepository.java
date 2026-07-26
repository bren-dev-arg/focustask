package com.example.backend.repository;

import com.example.backend.model.Tarea;
import com.example.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface TareaRepository extends JpaRepository<Tarea, Long> {


    List<Tarea> findByUsuarioIdUsuarioAndEliminadaFalse(
            Long idUsuario
    );


    Optional<Tarea> findByIdTareaAndUsuarioAndEliminadaFalse(
            Long idTarea,
            Usuario usuario
    );


}