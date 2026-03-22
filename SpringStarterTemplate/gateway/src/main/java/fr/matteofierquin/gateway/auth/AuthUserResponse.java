package fr.matteofierquin.gateway.auth;

import java.util.List;

public record AuthUserResponse(
        String id,
        String username,
        String email,
        String firstName,
        String lastName,
        List<String> roles
) {}
