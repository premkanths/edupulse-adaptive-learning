package com.edupulse.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.actuate.health.Health;
import org.springframework.boot.actuate.health.HealthIndicator;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class MlServiceHealthIndicator implements HealthIndicator {

    @Value("${edupulse.ml-service.url:http://localhost:8001}")
    private String mlServiceUrl;

    private final RestClient restClient = RestClient.builder().build();

    @Override
    public Health health() {
        try {
            String healthUrl = mlServiceUrl + "/health";
            var response = restClient.get()
                    .uri(healthUrl)
                    .retrieve()
                    .toBodilessEntity();

            if (response.getStatusCode().is2xxSuccessful()) {
                return Health.up()
                        .withDetail("ml_service_url", mlServiceUrl)
                        .withDetail("status", "ONLINE")
                        .build();
            } else {
                return Health.down()
                        .withDetail("ml_service_url", mlServiceUrl)
                        .withDetail("http_status", response.getStatusCode().value())
                        .build();
            }
        } catch (Exception ex) {
            return Health.down()
                    .withDetail("ml_service_url", mlServiceUrl)
                    .withDetail("error", ex.getMessage())
                    .withDetail("fallback", "Deterministic BKT and rule-based heuristic active")
                    .build();
        }
    }
}
