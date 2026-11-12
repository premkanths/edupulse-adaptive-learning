package com.edupulse.config;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Component;

import java.time.Duration;

@Component
public class AiTelemetryMetrics {

    private final MeterRegistry registry;

    public AiTelemetryMetrics(MeterRegistry registry) {
        this.registry = registry;
    }

    public void recordAiRequest(String tier, boolean success, Duration duration) {
        String status = success ? "success" : "failure";
        
        Counter.builder("edupulse.ai.requests.total")
                .description("Total number of AI requests dispatched across failover tiers")
                .tag("tier", tier)
                .tag("status", status)
                .register(registry)
                .increment();

        Timer.builder("edupulse.ai.latency.seconds")
                .description("Latency distribution of AI requests across failover tiers")
                .tag("tier", tier)
                .tag("status", status)
                .register(registry)
                .record(duration);
    }

    public void recordAktInference(boolean fallback, Duration duration) {
        String mode = fallback ? "bkt_fallback" : "akt_neural";

        Counter.builder("edupulse.akt.inferences.total")
                .description("Total cognitive knowledge tracing inferences performed")
                .tag("mode", mode)
                .register(registry)
                .increment();

        Timer.builder("edupulse.akt.latency.seconds")
                .description("Execution latency of AKT cognitive modeling")
                .tag("mode", mode)
                .register(registry)
                .record(duration);
    }
}
