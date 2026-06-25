package com.example.backend.controller;

import com.example.backend.dto.LoginDTO;
import com.example.backend.dto.UsuarioRegistroDTO;
import com.example.backend.model.Usuario;
import com.example.backend.service.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;


@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {


    private final UsuarioService usuarioService;


    public UsuarioController(
            UsuarioService usuarioService
    ){

        this.usuarioService = usuarioService;

    }




    @PostMapping
    public ResponseEntity<Usuario> registrarUsuario(
            @Valid  @RequestBody UsuarioRegistroDTO dto
    ){

        return ResponseEntity.ok(
                usuarioService.registrarUsuario(dto)
        );

    }





    @PostMapping("/login")
    public ResponseEntity<Usuario> iniciarSesion(
            @Valid @RequestBody LoginDTO dto
    ){

        return ResponseEntity.ok(
                usuarioService.iniciarSesion(dto)
        );

    }






    @GetMapping("/{id}")
    public ResponseEntity<Usuario> obtenerPerfil(
            @PathVariable Long id
    ){

        return ResponseEntity.ok(
                usuarioService.obtenerPerfil(id)
        );

    }







    @PutMapping("/{id}")
    public ResponseEntity<Usuario> actualizarPerfil(
            @PathVariable Long id,
            @RequestBody Usuario usuario
    ){

        return ResponseEntity.ok(
                usuarioService.actualizarPerfil(
                        id,
                        usuario
                )
        );

    }


}
