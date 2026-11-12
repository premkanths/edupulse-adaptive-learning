package com.edupulse;

import com.edupulse.config.AiTelemetryMetrics;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.simple.SimpleMeterRegistry;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.*;

class AiTelemetryTest {

    private MeterRegistry meterRegistry;
    private AiTelemetryMetrics telemetryMetrics;

    @BeforeEach
    void setUp() {
        meterRegistry = new SimpleMeterRegistry();
        telemetryMetrics = new AiTelemetryMetrics(meterRegistry);
    }

    @Test
    @DisplayName("1. Successfully records AI failover tier metrics and latency")
    void testAiRequestMetricRecording() {
        telemetryMetrics.recordAiRequest("gemini", true, Duration.ofMillis(350));
        telemetryMetrics.recordAiRequest("gemini", false, Duration.ofMillis(1200));
        telemetryMetrics.recordAiRequest("groq", true, Duration.ofMillis(180));

        double geminiSuccessCount = meterRegistry.get("edupulse.ai.requests.total")
                .tag("tier", "gemini")
                .tag("status", "success")
                .counter()
                .count();

        double geminiFailureCount = meterRegistry.get("edupulse.ai.requests.total")
                .tag("tier", "gemini")
                .tag("status", "failure")
                .counter()
                .count();

        double groqSuccessCount = meterRegistry.get("edupulse.ai.requests.total")
                .tag("tier", "groq")
                .tag("status", "success")
                .counter()
                .count();

        assertEquals(1.0, geminiSuccessCount);
        assertEquals(1.0, geminiFailureCount);
        assertEquals(1.0, groqSuccessCount);
    }

    @Test
    @DisplayName("2. Successfully records AKT cognitive tracing inference metrics")
    void testAktMetricRecording() {
        telemetryMetrics.recordAktInference(false, Duration.ofMillis(45));
        telemetryMetrics.recordAktInference(true, Duration.ofMillis(12));

        double neuralCount = meterRegistry.get("edupulse.akt.inferences.total")
                .tag("mode", "akt_neural")
                .counter()
                .count();

        double fallbackCount = meterRegistry.get("edupulse.akt.inferences.total")
                .tag("mode", "bkt_fallback")
                .counter()
                .count();

        assertEquals(1.0, neuralCount);
        assertEquals(1.0, fallbackCount);
    }
}
