package fr.matteofierquin.apiservice.dto;

public record UserRegistrationDto(
        String username,
        String email,
        String password,
        String firstName,
        String lastName
) {}