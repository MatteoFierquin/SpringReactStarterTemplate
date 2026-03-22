package fr.matteofierquin.apiservice.controller;

import fr.matteofierquin.apiservice.dto.UserRegistrationDto;
import fr.matteofierquin.apiservice.service.KeycloakAdminService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
public class RegistrationController {

    private final KeycloakAdminService keycloakAdminService;

    public RegistrationController(KeycloakAdminService keycloakAdminService) {
        this.keycloakAdminService = keycloakAdminService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody UserRegistrationDto userDto) {
        keycloakAdminService.createUserInKeycloak(userDto);
    }
}