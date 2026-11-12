package com.edupulse.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * High-performance sliding-window Token Bucket rate limiter protecting AI endpoints
 * from abuse, quota exhaustion, and denial of service.
 */
@Component
public class RateLimitingFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(RateLimitingFilter.class);
    private final ObjectMapper objectMapper = new ObjectMapper();

    // Map: clientKey -> BucketState
    private final Map<String, TokenBucket> buckets = new ConcurrentHashMap<>();

    // Rate limits (requests per minute)
    public static final int AI_BURST_CAPACITY = 30;
    public static final int AUTH_BURST_CAPACITY = 20;
    public static final int DEFAULT_BURST_CAPACITY = 180;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String path = request.getRequestURI();

        // Skip static resources, actuator, swagger, and WebSocket handshakes
        if (path.startsWith("/actuator") || path.startsWith("/swagger") ||
            path.startsWith("/v3/api-docs") || path.startsWith("/ws")) {
            filterChain.doFilter(request, response);
            return;
        }

        String clientKey = resolveClientKey(request);
        int limit = resolveLimit(path);

        TokenBucket bucket = buckets.computeIfAbsent(clientKey + ":" + getEndpointTier(path),
                k -> new TokenBucket(limit, 60_000L));

        if (!bucket.tryConsume()) {
            log.warn("Rate limit exceeded for client '{}' on path '{}' (limit: {}/min)", clientKey, path, limit);
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.setHeader("Retry-After", "60");
            response.setHeader("X-RateLimit-Limit", String.valueOf(limit));
            response.setHeader("X-RateLimit-Remaining", "0");

            Map<String, Object> body = Map.of(
                    "success", false,
                    "message", "Rate limit exceeded. You have made too many requests. Please wait a moment before trying again.",
                    "status", 429,
                    "path", path,
                    "limitPerMinute", limit
            );
            objectMapper.writeValue(response.getOutputStream(), body);
            return;
        }

        response.setHeader("X-RateLimit-Limit", String.valueOf(limit));
        response.setHeader("X-RateLimit-Remaining", String.valueOf(bucket.getAvailableTokens()));

        filterChain.doFilter(request, response);
    }

    private String resolveClientKey(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return "user:" + authHeader.substring(7, Math.min(27, authHeader.length()));
        }
        String xForwarded = request.getHeader("X-Forwarded-For");
        if (xForwarded != null && !xForwarded.isBlank()) {
            return "ip:" + xForwarded.split(",")[0].trim();
        }
        return "ip:" + request.getRemoteAddr();
    }

    private int resolveLimit(String path) {
        if (path.contains("/chat") || path.contains("/quiz-generator") || path.contains("/exam-papers/upload")) {
            return AI_BURST_CAPACITY;
        }
        if (path.contains("/auth/login") || path.contains("/auth/register")) {
            return AUTH_BURST_CAPACITY;
        }
        return DEFAULT_BURST_CAPACITY;
    }

    private String getEndpointTier(String path) {
        if (path.contains("/chat") || path.contains("/quiz-generator") || path.contains("/exam-papers/upload")) {
            return "AI";
        }
        if (path.contains("/auth/")) {
            return "AUTH";
        }
        return "GENERAL";
    }

    /**
     * Thread-safe Token Bucket implementation.
     */
    public static class TokenBucket {
        private final int capacity;
        private final long refillIntervalMs;
        private final AtomicInteger tokens;
        private volatile long lastRefillTimestamp;

        public TokenBucket(int capacity, long refillIntervalMs) {
            this.capacity = capacity;
            this.refillIntervalMs = refillIntervalMs;
            this.tokens = new AtomicInteger(capacity);
            this.lastRefillTimestamp = System.currentTimeMillis();
        }

        public synchronized boolean tryConsume() {
            refill();
            if (tokens.get() > 0) {
                tokens.decrementAndGet();
                return true;
            }
            return false;
        }

        private void refill() {
            long now = System.currentTimeMillis();
            if (now - lastRefillTimestamp >= refillIntervalMs) {
                tokens.set(capacity);
                lastRefillTimestamp = now;
            }
        }

        public int getAvailableTokens() {
            refill();
            return Math.max(0, tokens.get());
        }
    }
}
