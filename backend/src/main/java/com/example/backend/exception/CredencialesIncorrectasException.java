package com.example.backend.exception;


public class CredencialesIncorrectasException extends RuntimeException {


    public CredencialesIncorrectasException(String mensaje) {

        super(mensaje);

    }

}