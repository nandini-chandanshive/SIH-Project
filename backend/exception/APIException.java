package com.java.backend.exception;

public class APIException extends RuntimeException {
    public APIException(String message) {
        super(message);
    }
}
