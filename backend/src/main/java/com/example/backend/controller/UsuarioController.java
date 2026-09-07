package com.example.backend.controller;

import com.example.backend.dto.LoginDTO;
import com.example.backend.dto.LoginRespuestaDTO;
import com.example.backend.dto.UsuarioActualizarDTO;
import com.example.backend.dto.UsuarioRegistroDTO;
import com.example.backend.dto.UsuarioRespuestaDTO;
import com.example.backend.exception.EmailYaRegistradoException;
import com.example.backend.exception.RecursoNoEncontradoException;
import com.example.backend.model.Usuario;
import com.example.backend.repository.UsuarioRepository;
import com.example.backend.service.UsuarioService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    private final UsuarioService usuarioService;
    private final UsuarioRepository usuarioRepository;


    public UsuarioController(
            UsuarioService usuarioService,
            UsuarioRepository usuarioRepository
    ) {

        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;

    }


    @PostMapping("/registro")
    public ResponseEntity<UsuarioRespuestaDTO> registrarUsuario(
            @Valid @RequestBody UsuarioRegistroDTO dto
    ) {

        Usuario usuario =
                usuarioService.registrarUsuario(dto);


        UsuarioRespuestaDTO respuesta =
                new UsuarioRespuestaDTO(
                        usuario.getIdUsuario(),
                        usuario.getNombre(),
                        usuario.getApellido(),
                        usuario.getEmail(),
                        usuario.getRol().getNombre()
                );


        return ResponseEntity.status(HttpStatus.CREATED)
                .body(respuesta);

    }



    @PostMapping("/login")
    public ResponseEntity<LoginRespuestaDTO> iniciarSesion(
            @Valid @RequestBody LoginDTO dto
    ) {

        return ResponseEntity.ok(
                usuarioService.iniciarSesion(dto)
        );

    }



    @GetMapping("/perfil")
    public ResponseEntity<UsuarioRespuestaDTO> obtenerPerfil(
            Authentication authentication
    ) {

        Usuario usuario =
                obtenerUsuarioAutenticado(authentication);


        UsuarioRespuestaDTO respuesta =
                new UsuarioRespuestaDTO(
                        usuario.getIdUsuario(),
                        usuario.getNombre(),
                        usuario.getApellido(),
                        usuario.getEmail(),
                        usuario.getRol().getNombre()
                );


        return ResponseEntity.ok(respuesta);

    }



    @PutMapping("/perfil")
    public ResponseEntity<UsuarioRespuestaDTO> actualizarPerfil(
            Authentication authentication,
            @Valid @RequestBody UsuarioActualizarDTO dto
    ) {

        Usuario usuarioActual =
                obtenerUsuarioAutenticado(authentication);


        Usuario usuarioActualizado =
                usuarioService.actualizarPerfil(
                        usuarioActual.getIdUsuario(),
                        dto
                );


        UsuarioRespuestaDTO respuesta =
                new UsuarioRespuestaDTO(
                        usuarioActualizado.getIdUsuario(),
                        usuarioActualizado.getNombre(),
                        usuarioActualizado.getApellido(),
                        usuarioActualizado.getEmail(),
                        usuarioActualizado.getRol().getNombre()
                );


        return ResponseEntity.ok(respuesta);

    }

    @ExceptionHandler(EmailYaRegistradoException.class)
    public ResponseEntity<String> manejarEmailYaRegistrado(
            EmailYaRegistradoException ex
    ) {

        return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(ex.getMessage());

    }

    private Usuario obtenerUsuarioAutenticado(
            Authentication authentication
    ) {

        return usuarioRepository.findByEmail(
                        authentication.getName()
                )
                .orElseThrow(() ->
                        new RecursoNoEncontradoException(
                                "Usuario no encontrado"
                        )
                );

    }

}