package com.example.backend.mapper;

import com.example.backend.dto.UsuarioRegistroDTO;
import com.example.backend.model.Usuario;
import org.springframework.stereotype.Component;

@Component
public class UsuarioMapper {

    public Usuario toEntity(UsuarioRegistroDTO dto) {

        Usuario usuario = new Usuario();

        usuario.setNombre(
                dto.getNombre()
        );

        usuario.setApellido(
                dto.getApellido()
        );

        usuario.setEmail(
                dto.getEmail()
        );

        return usuario;
    }

}