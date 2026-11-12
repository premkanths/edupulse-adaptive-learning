package com.edupulse;

import com.edupulse.security.RateLimitingFilter;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class RateLimitingFilterTest {

    @Test
    @DisplayName("1. TokenBucket consumes tokens within burst limit")
    void testTokenBucketConsumption() {
        RateLimitingFilter.TokenBucket bucket = new RateLimitingFilter.TokenBucket(5, 60_000L);

        for (int i = 0; i < 5; i++) {
            assertTrue(bucket.tryConsume(), "Token " + (i + 1) + " should be successfully consumed");
        }

        // 6th token should be refused
        assertFalse(bucket.tryConsume(), "6th token must be rejected when bucket capacity of 5 is exhausted");
        assertEquals(0, bucket.getAvailableTokens());
    }

    @Test
    @DisplayName("2. TokenBucket refills after specified interval")
    void testTokenBucketRefill() throws InterruptedException {
        // Short refill window of 50ms for testing
        RateLimitingFilter.TokenBucket bucket = new RateLimitingFilter.TokenBucket(2, 50L);

        assertTrue(bucket.tryConsume());
        assertTrue(bucket.tryConsume());
        assertFalse(bucket.tryConsume(), "Should be exhausted");

        // Wait for refill interval
        Thread.sleep(60);

        assertTrue(bucket.tryConsume(), "Should allow consumption after refill window elapses");
    }
}
