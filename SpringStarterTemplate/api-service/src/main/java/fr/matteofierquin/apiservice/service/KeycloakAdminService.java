package fr.matteofierquin.apiservice.service;

import fr.matteofierquin.apiservice.dto.UserRegistrationDto;
import org.keycloak.admin.client.Keycloak;
import org.keycloak.admin.client.KeycloakBuilder;
import org.keycloak.representations.idm.CredentialRepresentation;
import org.keycloak.representations.idm.UserRepresentation;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Collections;
import jakarta.ws.rs.core.Response;
import fr.matteofierquin.apiservice.exception.UserAlreadyExistsException;

@Service
public class KeycloakAdminService {

    @Value("${KC_SERVER_URL:http://localhost:8080}")
    private String serverUrl;

    @Value("${KC_REALM_NAME:${KC_REALM:mon-projet}}")
    private String realm;

    @Value("${KC_BOOTSTRAP_ADMIN_USERNAME:admin}")
    private String adminUsername;

    @Value("${KC_BOOTSTRAP_ADMIN_PASSWORD:admin}")
    private String adminPassword;

    public void createUserInKeycloak(UserRegistrationDto dto) {
        Keycloak keycloak = KeycloakBuilder.builder()
                .serverUrl(serverUrl)
                .realm("master")
                .clientId("admin-cli")
                .username(adminUsername)
                .password(adminPassword)
                .build();

        UserRepresentation user = new UserRepresentation();
        user.setEnabled(true);
        user.setUsername(dto.username());
        user.setEmail(dto.email());
        user.setEmailVerified(true);
        user.setFirstName(dto.firstName());
        user.setLastName(dto.lastName());
        user.setRequiredActions(Collections.emptyList());

        CredentialRepresentation passwordCred = new CredentialRepresentation();
        passwordCred.setTemporary(false);
        passwordCred.setType(CredentialRepresentation.PASSWORD);
        passwordCred.setValue(dto.password());
        user.setCredentials(Collections.singletonList(passwordCred));

        try{
            Response response = keycloak.realm(realm).users().create(user);
            if (response.getStatus() != 201) {
                throw new UserAlreadyExistsException("User already exists in Keycloak");
            }
        }catch(Exception e){
            throw new RuntimeException("Failed to create user in Keycloak", e);
        }
    }
}