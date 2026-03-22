package fr.matteofierquin.gateway.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayRoutesConfig {

    @Bean
    public RouteLocator gatewayRoutes(
            RouteLocatorBuilder builder,
            @Value("${API_SERVICE_URI:http://api-service:${API_PORT:8081}}") String apiServiceUri
    ) {
        return builder.routes()
                .route("api-register-route", route -> route
                        .path("/api/public/register")
                        .uri(apiServiceUri)
                )
                .build();
    }
}
