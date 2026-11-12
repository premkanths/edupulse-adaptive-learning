package com.edupulse.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class PiiAnonymizerService {

    private static final Logger log = LoggerFactory.getLogger(PiiAnonymizerService.class);

    // Email Pattern
    private static final Pattern EMAIL_PATTERN = Pattern.compile(
            "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", Pattern.CASE_INSENSITIVE);

    // 10-digit Phone or +91 / +1 patterns
    private static final Pattern PHONE_PATTERN = Pattern.compile(
            "(?:\\+?\\d{1,3}[-\\s.]?)?\\(?\\d{3}\\)?[-\\s.]?\\d{3}[-\\s.]?\\d{4}|\\b[6-9]\\d{9}\\b");

    // University USN / Student Registration Numbers
    private static final Pattern REG_NO_PATTERN = Pattern.compile(
            "\\b(1[A-Z]{2}\\d{2}[A-Z]{2}\\d{3}|REG\\d{4,10}|STU\\d{4,8}|USN:?\\s*[A-Z0-9]+)\\b", Pattern.CASE_INSENSITIVE);

    // Explicit Name declarations e.g. "Student Name: Prem Kumar", "Name: Alex Johnson"
    private static final Pattern NAME_DECLARATION_PATTERN = Pattern.compile(
            "(?i)(?:student\\s+name|student|candidate\\s+name|name)\\s*[:=-]\\s*([A-Za-z]+(?:\\s+[A-Za-z]+){1,3})");

    /**
     * Masks PII before sending prompts to external cloud LLM providers.
     */
    public String maskPii(String text) {
        if (text == null || text.isEmpty()) {
            return text;
        }

        String sanitized = text;

        // 1. Mask explicit student names
        Matcher nameMatcher = NAME_DECLARATION_PATTERN.matcher(sanitized);
        StringBuffer nameBuffer = new StringBuffer();
        while (nameMatcher.find()) {
            nameMatcher.appendReplacement(nameBuffer, "Student: [STUDENT_ANONYMIZED]");
        }
        nameMatcher.appendTail(nameBuffer);
        sanitized = nameBuffer.toString();

        // 2. Mask Emails
        sanitized = EMAIL_PATTERN.matcher(sanitized).replaceAll("[EMAIL_PROTECTED]");

        // 3. Mask Phones
        sanitized = PHONE_PATTERN.matcher(sanitized).replaceAll("[PHONE_PROTECTED]");

        // 4. Mask Registration Numbers
        sanitized = REG_NO_PATTERN.matcher(sanitized).replaceAll("[STUDENT_ID_PROTECTED]");

        return sanitized;
    }
}
