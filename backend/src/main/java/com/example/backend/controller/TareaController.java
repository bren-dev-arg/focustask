package com.example.backend.controller;

import com.example.backend.dto.EstadoTareaDTO;
import com.example.backend.dto.TareaActualizarDTO;
import com.example.backend.dto.TareaDTO;
import com.example.backend.dto.TareaRespuestaDTO;
import com.example.backend.service.TareaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;


@RestController
@RequestMapping("/api/tareas")
@CrossOrigin(origins = "*")

public class TareaController {


    private final TareaService tareaService;


    public TareaController(
            TareaService tareaService
    ){

        this.tareaService = tareaService;

    }



    @GetMapping
    public ResponseEntity<List<TareaRespuestaDTO>> obtenerTareas(
            @RequestParam Long idUsuario){

        return ResponseEntity.ok(
                tareaService.obtenerTareas(idUsuario)
        );

    }





    @PostMapping
    public ResponseEntity<TareaRespuestaDTO> crearTarea(
            @Valid  @RequestBody TareaDTO dto
    ){

        return ResponseEntity.ok(
                tareaService.crearTarea(dto)
        );

    }







    @PutMapping("/{id}")
    public ResponseEntity<TareaRespuestaDTO> actualizarTarea(
            @PathVariable Long id,
            @Valid @RequestBody TareaActualizarDTO dto
    ){

        return ResponseEntity.ok(
                tareaService.actualizarTarea(
                        id,
                        dto
                )
        );

    }







    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarTarea(
            @PathVariable Long id
    ){

        tareaService.eliminarTarea(id);

        return ResponseEntity.noContent().build();

    }







    @PatchMapping("/{id}/estado")
    public ResponseEntity<TareaRespuestaDTO> cambiarEstado(
            @PathVariable Long id,
            @RequestBody EstadoTareaDTO dto
    ){

        return ResponseEntity.ok(
                tareaService.cambiarEstado(
                        id,
                        dto.getCompletada()
                )
        );

    }


}