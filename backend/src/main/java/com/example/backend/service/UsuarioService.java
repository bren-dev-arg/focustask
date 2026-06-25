package com.example.backend.service;

import com.example.backend.dto.LoginDTO;
import com.example.backend.dto.UsuarioRegistroDTO;
import com.example.backend.model.Usuario;
import com.example.backend.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import com.example.backend.exception.RecursoNoEncontradoException;
import com.example.backend.exception.CredencialesIncorrectasException;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;


    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }


    public Usuario registrarUsuario(UsuarioRegistroDTO dto) {

        if(usuarioRepository.findByEmail(dto.getEmail()).isPresent()){

            throw new RuntimeException(
                    "El email ya está registrado"
            );

        }

        Usuario usuario = new Usuario();

        usuario.setNombre(
                dto.getNombre()
        );

        usuario.setEmail(
                dto.getEmail()
        );

        usuario.setPasswordHash(
                dto.getContrasena()
        );

        usuario.setFechaRegistro(
               LocalDateTime.now()
        );


        return usuarioRepository.save(usuario);

    }


    public Usuario iniciarSesion(LoginDTO dto) {

        Optional<Usuario> usuario =
                usuarioRepository.findByEmail(
                        dto.getEmail()
                );


        if(usuario.isEmpty()){

            throw new RecursoNoEncontradoException(
                    "Usuario no encontrado"
            );

        }


        Usuario usuarioEncontrado =
                usuario.get();


        if(!usuarioEncontrado.getPasswordHash()
                .equals(dto.getContrasena())){


            throw new CredencialesIncorrectasException(
                    "Contraseña incorrecta"
            );

        }


        return usuarioEncontrado;

    }


    public Usuario obtenerPerfil(Long idUsuario){

        return usuarioRepository.findById(idUsuario)
                .orElseThrow(
                        () -> new RecursoNoEncontradoException(
                                "Usuario no encontrado"
                        )
                );

    }


    public Usuario actualizarPerfil(
            Long idUsuario,
            Usuario usuarioActualizado
    ){

        Usuario usuario =
                obtenerPerfil(idUsuario);


        usuario.setNombre(
                usuarioActualizado.getNombre()
        );


        usuario.setEmail(
                usuarioActualizado.getEmail()
        );


        return usuarioRepository.save(usuario);

    }

}