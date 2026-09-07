package com.example.backend.controller;

import com.example.backend.dto.EstadoTareaDTO;
import com.example.backend.dto.TareaActualizarDTO;
import com.example.backend.dto.TareaDTO;
import com.example.backend.dto.TareaRespuestaDTO;
import com.example.backend.exception.RecursoNoEncontradoException;
import com.example.backend.model.Usuario;
import com.example.backend.repository.UsuarioRepository;
import com.example.backend.service.TareaService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/tareas")
@CrossOrigin(origins = "*")

public class TareaController {


    private final TareaService tareaService;

    private final UsuarioRepository usuarioRepository;



    public TareaController(
            TareaService tareaService,
            UsuarioRepository usuarioRepository
    ){

        this.tareaService = tareaService;
        this.usuarioRepository = usuarioRepository;

    }




    private Usuario obtenerUsuarioAutenticado(
            Authentication authentication
    ){

        return usuarioRepository.findByEmail(
                        authentication.getName()
                )
                .orElseThrow(
                        () -> new RecursoNoEncontradoException(
                                "Usuario no encontrado"
                        )
                );

    }





    @GetMapping
    public ResponseEntity<List<TareaRespuestaDTO>> obtenerTareas(
            Authentication authentication
    ){

        Usuario usuario =
                obtenerUsuarioAutenticado(authentication);


        return ResponseEntity.ok(
                tareaService.obtenerTareas(usuario)
        );

    }






    @PostMapping
    public ResponseEntity<TareaRespuestaDTO> crearTarea(
            @Valid @RequestBody TareaDTO dto,
            Authentication authentication
    ){

        Usuario usuario =
                obtenerUsuarioAutenticado(authentication);


        return ResponseEntity.status(HttpStatus.CREATED).body(
                tareaService.crearTarea(
                        dto,
                        usuario
                )
        );

    }







    @PutMapping("/{id}")
    public ResponseEntity<TareaRespuestaDTO> actualizarTarea(
            @Positive
            @PathVariable Long id,
            @Valid @RequestBody TareaActualizarDTO dto,
            Authentication authentication
    ){

        Usuario usuario =
                obtenerUsuarioAutenticado(authentication);


        return ResponseEntity.ok(
                tareaService.actualizarTarea(
                        id,
                        dto,
                        usuario
                )
        );

    }








    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarTarea(
            @Positive
            @PathVariable Long id,
            Authentication authentication
    ){

        Usuario usuario =
                obtenerUsuarioAutenticado(authentication);


        tareaService.eliminarTarea(
                id,
                usuario
        );


        return ResponseEntity.noContent().build();

    }








    @PatchMapping("/{id}/estado")
    public ResponseEntity<TareaRespuestaDTO> cambiarEstado(
            @Positive
            @PathVariable Long id,
           @Valid  @RequestBody EstadoTareaDTO dto,
            Authentication authentication
    ){

        Usuario usuario =
                obtenerUsuarioAutenticado(authentication);


        return ResponseEntity.ok(
                tareaService.cambiarEstado(
                        id,
                        dto.getCompletada(),
                        usuario
                )
        );

    }


}