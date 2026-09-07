package com.example.backend.service;

import com.example.backend.dto.LoginDTO;
import com.example.backend.dto.LoginRespuestaDTO;
import com.example.backend.dto.UsuarioActualizarDTO;
import com.example.backend.dto.UsuarioRegistroDTO;
import com.example.backend.exception.EmailYaRegistradoException;
import com.example.backend.exception.RecursoNoEncontradoException;
import com.example.backend.mapper.UsuarioMapper;
import com.example.backend.model.Rol;
import com.example.backend.model.Usuario;
import com.example.backend.repository.RolRepository;
import com.example.backend.repository.UsuarioRepository;
import com.example.backend.security.JwtService;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UsuarioMapper usuarioMapper;


    public UsuarioService(
            UsuarioRepository usuarioRepository,
            RolRepository rolRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager,
            UsuarioMapper usuarioMapper
    ) {

        this.usuarioRepository = usuarioRepository;
        this.rolRepository = rolRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.usuarioMapper = usuarioMapper;
    }


    public Usuario registrarUsuario(
            UsuarioRegistroDTO dto
    ) {

        if (usuarioRepository.findByEmail(dto.getEmail()).isPresent()) {

            throw new EmailYaRegistradoException(
                    "El email ya está registrado"
            );

        }


        Rol rol = rolRepository.findByNombre("USER")
                .orElseThrow(() ->
                        new RecursoNoEncontradoException(
                                "Rol USER no encontrado"
                        )
                );


        Usuario usuario = usuarioMapper.toEntity(dto);


        usuario.setPasswordHash(
                passwordEncoder.encode(
                        dto.getContrasena()
                )
        );


        usuario.setFechaRegistro(
                LocalDateTime.now()
        );


        usuario.setRol(rol);


        return usuarioRepository.save(usuario);

    }




    public LoginRespuestaDTO iniciarSesion(
            LoginDTO dto
    ) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        dto.getEmail(),
                        dto.getContrasena()
                )
        );


        Usuario usuario =
                usuarioRepository.findByEmail(dto.getEmail())
                        .orElseThrow(() ->
                                new RecursoNoEncontradoException(
                                        "Usuario no encontrado"
                                )
                        );


        String token =
                jwtService.generateToken(usuario);


        return new LoginRespuestaDTO(
                token,
                usuario.getIdUsuario()
        );

    }



    public Usuario obtenerPerfil(
            Long idUsuario
    ) {

        return usuarioRepository.findById(idUsuario)
                .orElseThrow(() ->
                        new RecursoNoEncontradoException(
                                "Usuario no encontrado"
                        )
                );

    }



    public Usuario actualizarPerfil(
            Long idUsuario,
            UsuarioActualizarDTO dto
    ) {

        Usuario usuario =
                obtenerPerfil(idUsuario);


        usuario.setNombre(
                dto.getNombre()
        );


        usuario.setApellido(
                dto.getApellido()
        );


        return usuarioRepository.save(usuario);

    }

}