package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.model.*;
import com.example.backend.repository.*;
import org.springframework.stereotype.Service;
import com.example.backend.exception.RecursoNoEncontradoException;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class TareaService {


    private final TareaRepository tareaRepository;

    private final UsuarioRepository usuarioRepository;

    private final CategoriaRepository categoriaRepository;

    private final PrioridadRepository prioridadRepository;



    public TareaService(
            TareaRepository tareaRepository,
            UsuarioRepository usuarioRepository,
            CategoriaRepository categoriaRepository,
            PrioridadRepository prioridadRepository
    ) {

        this.tareaRepository = tareaRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
        this.prioridadRepository = prioridadRepository;

    }





    public TareaRespuestaDTO crearTarea(TareaDTO dto){


        Usuario usuario =
                usuarioRepository.findById(
                                dto.getIdUsuario()
                        )
                        .orElseThrow(
                                () -> new RecursoNoEncontradoException(
                                        "Usuario no encontrado"
                                )
                        );



        Categoria categoria =
                categoriaRepository.findById(
                                dto.getIdCategoria()
                        )
                        .orElseThrow(
                                () -> new RecursoNoEncontradoException(
                                        "Categoria no encontrada"
                                )
                        );



        Prioridad prioridad =
                prioridadRepository.findById(
                                dto.getIdPrioridad()
                        )
                        .orElseThrow(
                                () -> new RecursoNoEncontradoException(
                                        "Prioridad no encontrada"
                                )
                        );



        Tarea tarea = new Tarea();


        tarea.setTitulo(
                dto.getTitulo()
        );


        tarea.setCompletada(false);

        tarea.setEliminada(false);


        tarea.setFechaLimite(
                dto.getFechaLimite()
        );


        tarea.setUsuario(
                usuario
        );


        tarea.setCategoria(
                categoria
        );


        tarea.setPrioridad(
                prioridad
        );



        Tarea guardada =
                tareaRepository.save(tarea);



        return convertirDTO(
                guardada
        );

    }





    public List<TareaRespuestaDTO> obtenerTareas(Long idUsuario){


        return tareaRepository.findByUsuarioIdUsuarioAndEliminadaFalse(idUsuario)
                .stream()
                .map(this::convertirDTO)
                .collect(Collectors.toList());

    }







    public TareaRespuestaDTO actualizarTarea(
            Long id,
            TareaActualizarDTO dto
    ){


        Tarea tarea =
                tareaRepository.findByIdTareaAndEliminadaFalse(id)
                        .orElseThrow(
                                () -> new RecursoNoEncontradoException(
                                        "Tarea no encontrada"
                                )
                        );



        tarea.setTitulo(
                dto.getTitulo()
        );


        tarea.setFechaLimite(
                dto.getFechaLimite()
        );


        if(dto.getIdCategoria() != null){


            Categoria categoria =
                    categoriaRepository.findById(
                                    dto.getIdCategoria()
                            )
                            .orElseThrow(
                                    () -> new RecursoNoEncontradoException(
                                            "Categoria no encontrada"
                                    )
                            );


            tarea.setCategoria(
                    categoria
            );

        }



        if(dto.getIdPrioridad() != null){


            Prioridad prioridad =
                    prioridadRepository.findById(
                                    dto.getIdPrioridad()
                            )
                            .orElseThrow(
                                    () -> new RecursoNoEncontradoException(
                                            "Prioridad no encontrada"
                                    )
                            );


            tarea.setPrioridad(
                    prioridad
            );

        }



        Tarea actualizada =
                tareaRepository.save(tarea);



        return convertirDTO(
                actualizada
        );

    }








    public void eliminarTarea(Long id){


        Tarea tarea =
                tareaRepository.findByIdTareaAndEliminadaFalse(id)
                        .orElseThrow(
                                () -> new RecursoNoEncontradoException(
                                        "Tarea no encontrada"
                                )
                        );


        tarea.setEliminada(true);

        tareaRepository.save(tarea);

    }








    public TareaRespuestaDTO cambiarEstado(
            Long id,
            Boolean completada
    ){


        Tarea tarea =
                tareaRepository.findByIdTareaAndEliminadaFalse(id)
                        .orElseThrow(
                                () -> new RecursoNoEncontradoException(
                                        "Tarea no encontrada"
                                )
                        );


        tarea.setCompletada(
                completada
        );


        return convertirDTO(
                tareaRepository.save(tarea)
        );

    }









    private TareaRespuestaDTO convertirDTO(
            Tarea tarea
    ){


        TareaRespuestaDTO dto =
                new TareaRespuestaDTO();



        dto.setIdTarea(
                tarea.getIdTarea()
        );


        dto.setTitulo(
                tarea.getTitulo()
        );


        dto.setCompletada(
                tarea.getCompletada()
        );


        dto.setFechaLimite(
                tarea.getFechaLimite()
        );



        CategoriaRespuestaDTO categoriaDTO =
                new CategoriaRespuestaDTO();


        categoriaDTO.setIdCategoria(
                tarea.getCategoria().getIdCategoria()
        );


        categoriaDTO.setNombreCategoria(
                tarea.getCategoria().getNombreCategoria()
        );


        dto.setCategoria(
                categoriaDTO
        );




        PrioridadRespuestaDTO prioridadDTO =
                new PrioridadRespuestaDTO();


        prioridadDTO.setIdPrioridad(
                tarea.getPrioridad().getIdPrioridad()
        );


        prioridadDTO.setNivel(
                tarea.getPrioridad().getNivel()
        );


        dto.setPrioridad(
                prioridadDTO
        );



        return dto;

    }


}