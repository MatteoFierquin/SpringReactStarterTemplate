package fr.matteofierquin.gateway.auth;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public/auth")
public class AuthController {

    @GetMapping("/me")
    public AuthSessionResponse me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return new AuthSessionResponse(false, null);
        }

        Object principal = authentication.getPrincipal();
        List<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .sorted()
                .toList();

        if (principal instanceof OidcUser oidcUser) {
            return new AuthSessionResponse(true, new AuthUserResponse(
                    oidcUser.getSubject(),
                    oidcUser.getPreferredUsername(),
                    nonNull(oidcUser.getEmail()),
                    oidcUser.getGivenName(),
                    oidcUser.getFamilyName(),
                    roles
            ));
        }

        if (principal instanceof OAuth2User oauth2User) {
            return new AuthSessionResponse(true, new AuthUserResponse(
                    oauth2User.getAttribute("sub"),
                    firstNonBlank(
                            oauth2User.getAttribute("preferred_username"),
                            oauth2User.getName()
                    ),
                    nonNull(oauth2User.getAttribute("email")),
                    oauth2User.getAttribute("given_name"),
                    oauth2User.getAttribute("family_name"),
                    roles
            ));
        }

        if (principal instanceof Jwt jwt) {
            return new AuthSessionResponse(true, new AuthUserResponse(
                    jwt.getSubject(),
                    firstNonBlank(jwt.getClaimAsString("preferred_username"), jwt.getSubject()),
                    nonNull(jwt.getClaimAsString("email")),
                    jwt.getClaimAsString("given_name"),
                    jwt.getClaimAsString("family_name"),
                    roles
            ));
        }

        return new AuthSessionResponse(true, new AuthUserResponse(
                authentication.getName(),
                authentication.getName(),
                "",
                null,
                null,
                roles
        ));
    }

    private String firstNonBlank(String first, String fallback) {
        if (first != null && !first.isBlank()) {
            return first;
        }
        return fallback;
    }

    private String nonNull(String value) {
        return value == null ? "" : value;
    }
}
