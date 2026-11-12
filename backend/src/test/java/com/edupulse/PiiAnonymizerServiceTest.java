package com.edupulse;

import com.edupulse.service.PiiAnonymizerService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PiiAnonymizerServiceTest {

    private PiiAnonymizerService anonymizer;

    @BeforeEach
    void setUp() {
        anonymizer = new PiiAnonymizerService();
    }

    @Test
    @DisplayName("1. Anonymizes email addresses completely")
    void testEmailMasking() {
        String input = "Please review the submission by student rahul.sharma@college.edu on Data Structures.";
        String masked = anonymizer.maskPii(input);

        assertFalse(masked.contains("rahul.sharma@college.edu"));
        assertTrue(masked.contains("[EMAIL_PROTECTED]"));
    }

    @Test
    @DisplayName("2. Anonymizes Indian and International phone numbers")
    void testPhoneMasking() {
        String input = "Emergency contact: +91 9876543210 or alternate 9845123456.";
        String masked = anonymizer.maskPii(input);

        assertFalse(masked.contains("9876543210"));
        assertFalse(masked.contains("9845123456"));
        assertTrue(masked.contains("[PHONE_PROTECTED]"));
    }

    @Test
    @DisplayName("3. Anonymizes University USN and Registration numbers")
    void testRegistrationNumberMasking() {
        String input = "Candidate Roll: 1MS21CS042 and Registration REG89201 scored 42 marks.";
        String masked = anonymizer.maskPii(input);

        assertFalse(masked.contains("1MS21CS042"));
        assertFalse(masked.contains("REG89201"));
        assertTrue(masked.contains("[STUDENT_ID_PROTECTED]"));
    }

    @Test
    @DisplayName("4. Anonymizes explicit student names declared in prompts")
    void testStudentNameMasking() {
        String input = "Student Name: Premkanth Sharma has completed Module 3.";
        String masked = anonymizer.maskPii(input);

        assertFalse(masked.contains("Premkanth Sharma"));
        assertTrue(masked.contains("[STUDENT_ANONYMIZED]"));
    }

    @Test
    @DisplayName("5. Handles null or empty inputs safely")
    void testNullOrEmptyInput() {
        assertNull(anonymizer.maskPii(null));
        assertEquals("", anonymizer.maskPii(""));
    }
}
