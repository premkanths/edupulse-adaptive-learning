package com.edupulse.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.cache.RedisCacheManager;
import org.springframework.data.redis.connection.RedisConnectionFactory;

import java.time.Duration;

@Configuration
@EnableCaching
public class CacheConfig {

    private static final Logger log = LoggerFactory.getLogger(CacheConfig.class);

    @Bean
    @Primary
    public CacheManager cacheManager(org.springframework.beans.factory.ObjectProvider<RedisConnectionFactory> connectionFactoryProvider) {
        RedisConnectionFactory connectionFactory = connectionFactoryProvider.getIfAvailable();
        if (connectionFactory != null) {
            try {
                // Test Redis connection
                connectionFactory.getConnection().ping();
                log.info("Redis is active! Initializing distributed RedisCacheManager with 15-minute default TTL.");
                RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
                        .entryTtl(Duration.ofMinutes(15))
                        .disableCachingNullValues();

                return RedisCacheManager.builder(connectionFactory)
                        .cacheDefaults(config)
                        .build();
            } catch (Exception ex) {
                log.warn("Redis connection could not be established ({}). Falling back to high-speed in-memory ConcurrentMapCacheManager.", ex.getMessage());
            }
        } else {
            log.info("Redis connection factory not found. Using high-speed in-memory ConcurrentMapCacheManager.");
        }

        return new ConcurrentMapCacheManager("studentDashboard", "topicMastery", "atRiskSummary", "ragPassages");
    }
}
