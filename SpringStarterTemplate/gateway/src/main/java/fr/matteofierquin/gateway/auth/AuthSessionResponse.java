package fr.matteofierquin.gateway.auth;

public record AuthSessionResponse(
        boolean authenticated,
        AuthUserResponse user
) {}
