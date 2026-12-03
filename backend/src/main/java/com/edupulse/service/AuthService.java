package com.edupulse.service;

import com.edupulse.dto.AuthRequest;
import com.edupulse.dto.AuthResponse;
import com.edupulse.dto.RegisterRequest;
import com.edupulse.dto.UserDto;
import com.edupulse.entity.ClassEntity;
import com.edupulse.entity.Role;
import com.edupulse.entity.User;
import com.edupulse.exception.BadRequestException;
import com.edupulse.exception.UnauthorizedException;
import com.edupulse.repository.ClassRepository;
import com.edupulse.repository.UserRepository;
import com.edupulse.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final ClassRepository classRepository;
    private final RiskPredictionService riskPredictionService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository,
                       ClassRepository classRepository,
                       RiskPredictionService riskPredictionService,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.classRepository = classRepository;
        this.riskPredictionService = riskPredictionService;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    private void enrollRealStudentInDemoClasses(User student) {
        if (student == null || student.getRole() != Role.STUDENT) return;
        String email = student.getEmail() != null ? student.getEmail().toLowerCase() : "";
        if (email.endsWith("@edupulse.local")) return;

        boolean updatedUser = false;
        if (student.getDepartment() == null || student.getDepartment().isBlank()) {
            student.setDepartment("Computer Science & Engineering");
            updatedUser = true;
        }
        if (student.getAcademicInfo() == null || student.getAcademicInfo().isBlank()) {
            student.setAcademicInfo("CS Year 4 - Section D (Live Demo)");
            updatedUser = true;
        }
        if (!student.isEmailNotifications()) {
            student.setEmailNotifications(true);
            updatedUser = true;
        }
        if (updatedUser) {
            student = userRepository.save(student);
        }

        final User enrolledStudent = student;
        List<ClassEntity> allClasses = classRepository.findAll();
        for (ClassEntity cls : allClasses) {
            String cname = cls.getName() != null ? cls.getName() : "";
            if (cname.contains("Section D") || cname.contains("Section A")) {
                if (cls.getStudents().stream().noneMatch(s -> s.getId().equals(enrolledStudent.getId()))) {
                    cls.getStudents().add(enrolledStudent);
                    classRepository.save(cls);
                }
            }
        }

        if (riskPredictionService.getLatestPrediction(student.getId()).isEmpty()) {
            try {
                riskPredictionService.evaluateStudentRisk(student.getId());
            } catch (Exception ignored) {
                // Non-blocking fallback
            }
        }
    }

    @Transactional
    public UserDto registerStudent(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail().trim().toLowerCase())) {
            throw new BadRequestException("Email is already registered: " + request.getEmail());
        }

        // Public registration always assigns STUDENT role. Teacher/Admin must be created by an Admin.
        User user = new User(
                request.getName().trim(),
                request.getEmail().trim().toLowerCase(),
                passwordEncoder.encode(request.getPassword()),
                Role.STUDENT
        );
        user.setDepartment("Computer Science & Engineering");
        user.setAcademicInfo("CS Year 4 - Section D (Live Demo)");
        user.setEmailNotifications(true);

        User savedUser = userRepository.save(user);
        enrollRealStudentInDemoClasses(savedUser);
        return UserDto.fromEntity(savedUser);
    }

    @Transactional
    public AuthResponse login(AuthRequest request) {
        String inputEmail = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(inputEmail)
                .or(() -> {
                    if (!inputEmail.contains("@")) {
                        return userRepository.findByEmail(inputEmail + "@edupulse.local");
                    }
                    if (inputEmail.endsWith("@edupulse.edu") || inputEmail.endsWith("@edupulse.com")) {
                        String prefix = inputEmail.substring(0, inputEmail.indexOf("@"));
                        return userRepository.findByEmail(prefix + "@edupulse.local");
                    }
                    return java.util.Optional.empty();
                })
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        if (!user.isActive()) {
            throw new UnauthorizedException("This account has been deactivated. Please contact an administrator.");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), request.getPassword())
        );

        enrollRealStudentInDemoClasses(user);

        String token = tokenProvider.generateToken(authentication);
        return new AuthResponse(token, UserDto.fromEntity(user));
    }
}
