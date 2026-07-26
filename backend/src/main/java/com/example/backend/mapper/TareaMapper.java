package com.example.backend.mapper;

import com.example.backend.dto.CategoriaRespuestaDTO;
import com.example.backend.dto.PrioridadRespuestaDTO;
import com.example.backend.dto.TareaDTO;
import com.example.backend.dto.TareaRespuestaDTO;
import com.example.backend.model.Tarea;
import org.springframework.stereotype.Component;

@Component
public class TareaMapper {

    public Tarea toEntity(TareaDTO dto) {

        Tarea tarea = new Tarea();

        tarea.setTitulo(dto.getTitulo());
        tarea.setFechaLimite(dto.getFechaLimite());
        tarea.setCompletada(false);
        tarea.setEliminada(false);

        return tarea;
    }

    public TareaRespuestaDTO toDTO(Tarea tarea) {

        TareaRespuestaDTO dto = new TareaRespuestaDTO();

        dto.setIdTarea(tarea.getIdTarea());
        dto.setTitulo(tarea.getTitulo());
        dto.setCompletada(tarea.getCompletada());
        dto.setFechaLimite(tarea.getFechaLimite());

        CategoriaRespuestaDTO categoriaDTO = new CategoriaRespuestaDTO();
        categoriaDTO.setIdCategoria(tarea.getCategoria().getIdCategoria());
        categoriaDTO.setNombreCategoria(tarea.getCategoria().getNombreCategoria());
        dto.setCategoria(categoriaDTO);

        PrioridadRespuestaDTO prioridadDTO = new PrioridadRespuestaDTO();
        prioridadDTO.setIdPrioridad(tarea.getPrioridad().getIdPrioridad());
        prioridadDTO.setNivel(tarea.getPrioridad().getNivel());
        dto.setPrioridad(prioridadDTO);

        return dto;
    }

}