package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.exception.RecursoNoEncontradoException;
import com.example.backend.mapper.TareaMapper;
import com.example.backend.model.*;
import com.example.backend.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TareaService {

    private final TareaRepository tareaRepository;
    private final CategoriaRepository categoriaRepository;
    private final PrioridadRepository prioridadRepository;
    private final TareaMapper tareaMapper;

    public TareaService(
            TareaRepository tareaRepository,
            CategoriaRepository categoriaRepository,
            PrioridadRepository prioridadRepository,
            TareaMapper tareaMapper
    ) {

        this.tareaRepository = tareaRepository;
        this.categoriaRepository = categoriaRepository;
        this.prioridadRepository = prioridadRepository;
        this.tareaMapper = tareaMapper;
    }

    public TareaRespuestaDTO crearTarea(
            TareaDTO dto,
            Usuario usuario
    ) {
        validarFechaLimite(dto.getFechaLimite());

        Categoria categoria = categoriaRepository.findById(dto.getIdCategoria())
                .orElseThrow(() ->
                        new RecursoNoEncontradoException("Categoria no encontrada")
                );

        Prioridad prioridad = prioridadRepository.findById(dto.getIdPrioridad())
                .orElseThrow(() ->
                        new RecursoNoEncontradoException("Prioridad no encontrada")
                );

        Tarea tarea = tareaMapper.toEntity(dto);

        tarea.setUsuario(usuario);
        tarea.setCategoria(categoria);
        tarea.setPrioridad(prioridad);

        Tarea guardada = tareaRepository.save(tarea);

        return tareaMapper.toDTO(guardada);
    }

    public List<TareaRespuestaDTO> obtenerTareas(
            Usuario usuario
    ) {

        return tareaRepository
                .findByUsuarioIdUsuarioAndEliminadaFalse(usuario.getIdUsuario())
                .stream()
                .map(tareaMapper::toDTO)
                .collect(Collectors.toList());

    }

    public TareaRespuestaDTO actualizarTarea(
            Long id,
            TareaActualizarDTO dto,
            Usuario usuario
    ) {
        validarFechaLimite(dto.getFechaLimite());

        Tarea tarea = tareaRepository
                .findByIdTareaAndUsuarioAndEliminadaFalse(id, usuario)
                .orElseThrow(() ->
                        new RecursoNoEncontradoException("Tarea no encontrada")
                );

        tarea.setTitulo(dto.getTitulo());
        tarea.setFechaLimite(dto.getFechaLimite());

        if (dto.getIdCategoria() != null) {

            Categoria categoria = categoriaRepository.findById(dto.getIdCategoria())
                    .orElseThrow(() ->
                            new RecursoNoEncontradoException("Categoria no encontrada")
                    );

            tarea.setCategoria(categoria);
        }

        if (dto.getIdPrioridad() != null) {

            Prioridad prioridad = prioridadRepository.findById(dto.getIdPrioridad())
                    .orElseThrow(() ->
                            new RecursoNoEncontradoException("Prioridad no encontrada")
                    );

            tarea.setPrioridad(prioridad);
        }

        Tarea actualizada = tareaRepository.save(tarea);

        return tareaMapper.toDTO(actualizada);

    }

    public void eliminarTarea(
            Long id,
            Usuario usuario
    ) {

        Tarea tarea = tareaRepository
                .findByIdTareaAndUsuarioAndEliminadaFalse(id, usuario)
                .orElseThrow(() ->
                        new RecursoNoEncontradoException("Tarea no encontrada")
                );

        tarea.setEliminada(true);

        tareaRepository.save(tarea);

    }

    public TareaRespuestaDTO cambiarEstado(
            Long id,
            Boolean completada,
            Usuario usuario
    ) {

        Tarea tarea = tareaRepository
                .findByIdTareaAndUsuarioAndEliminadaFalse(id, usuario)
                .orElseThrow(() ->
                        new RecursoNoEncontradoException("Tarea no encontrada")
                );

        tarea.setCompletada(completada);

        return tareaMapper.toDTO(
                tareaRepository.save(tarea)
        );

    }

    private void validarFechaLimite(LocalDate fecha) {

        if (fecha == null) {
            return;
        }

        LocalDate hoy = LocalDate.now();
        LocalDate fechaMaxima = hoy.plusYears(1);

        if (fecha.isBefore(hoy)) {
            throw new IllegalArgumentException(
                    "La fecha límite no puede ser anterior a hoy"
            );
        }

        if (fecha.isAfter(fechaMaxima)) {
            throw new IllegalArgumentException(
                    "La fecha límite no puede superar un año desde hoy"
            );
        }
    }


}