package fr.matteofierquin.apiservice.dto;

public record ErrorResponse(
        int status,
        String message,
        long timestamp,
        String path) {
}