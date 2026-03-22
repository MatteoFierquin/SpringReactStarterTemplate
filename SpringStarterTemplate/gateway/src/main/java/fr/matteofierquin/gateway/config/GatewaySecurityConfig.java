package fr.matteofierquin.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.oauth2.client.oidc.web.server.logout.OidcClientInitiatedServerLogoutSuccessHandler;
import org.springframework.security.oauth2.client.registration.ReactiveClientRegistrationRepository;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.security.web.server.authentication.logout.ServerLogoutSuccessHandler;

@Configuration
@EnableWebFluxSecurity
public class GatewaySecurityConfig {

    @Bean
    public SecurityWebFilterChain springSecurityFilterChain(ServerHttpSecurity http, 
                                                           ReactiveClientRegistrationRepository clientRegistrationRepository) {
        http
            .csrf(csrf -> csrf.disable())            
            .authorizeExchange(exchanges -> exchanges
                .pathMatchers("/public/**", "/api/public/**", "/actuator/**").permitAll()
                .anyExchange().authenticated()
            )
            // Support Web (Browser) : OAuth2 Login with Session
            .oauth2Login(Customizer.withDefaults())
            // Support Mobile (Apps) : JWT Bearer Token in Authorization header
            .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))
            .logout(logout -> logout
                .logoutSuccessHandler(oidcLogoutSuccessHandler(clientRegistrationRepository))
            );

        return http.build();
    }

    
    private ServerLogoutSuccessHandler oidcLogoutSuccessHandler(ReactiveClientRegistrationRepository repository) {
        OidcClientInitiatedServerLogoutSuccessHandler logoutHandler = 
            new OidcClientInitiatedServerLogoutSuccessHandler(repository);
        
        logoutHandler.setPostLogoutRedirectUri("{baseUrl}");        
        return logoutHandler;
    }
}