package com.example.tracker.service;

import com.example.tracker.config.JwtService;
import com.example.tracker.dto.AuthenticationRequest;
import com.example.tracker.dto.AuthenticationResponse;
import com.example.tracker.dto.RegisterRequest;
import com.example.tracker.entity.*;
import com.example.tracker.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

        private final UserRepository userRepository;
        private final StudentProfileRepository studentProfileRepository;
        private final TeacherProfileRepository teacherProfileRepository;
        private final ParentProfileRepository parentProfileRepository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        public AuthenticationResponse register(RegisterRequest request) {
                var user = User.builder()
                                .name(request.getName())
                                .email(request.getEmail())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .role(request.getRole())
                                .build();
                var savedUser = userRepository.save(user);

                // Create specific profile based on role
                switch (request.getRole()) {
                        case STUDENT:
                                var studentProfile = StudentProfile.builder()
                                                .user(savedUser)
                                                .className(request.getClassName())
                                                .section(request.getSection())
                                                .rollNumber(request.getRollNumber())
                                                .uniqueRollNumber(request.getUniqueRollNumber())
                                                .build();
                                studentProfileRepository.save(studentProfile);
                                break;
                        case TEACHER:
                                var teacherProfile = TeacherProfile.builder()
                                                .user(savedUser)
                                                .subject(request.getSubject())
                                                .sections(request.getSections())
                                                .build();
                                teacherProfileRepository.save(teacherProfile);
                                break;
                        case PARENT:
                                User student = null;
                                // Allow parent to register using either student ID or unique roll number
                                if (request.getStudentId() != null) {
                                        student = userRepository.findById(request.getStudentId()).orElse(null);
                                } else if (request.getStudentRollNumber() != null) {
                                        var foundStudentProfile = studentProfileRepository
                                                        .findByUniqueRollNumber(request.getStudentRollNumber());
                                        if (foundStudentProfile.isPresent()) {
                                                student = foundStudentProfile.get().getUser();
                                        }
                                }
                                var parentProfile = ParentProfile.builder()
                                                .user(savedUser)
                                                .student(student)
                                                .build();
                                parentProfileRepository.save(parentProfile);
                                break;
                }

                var jwtToken = jwtService.generateToken(user);
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .role(user.getRole())
                                .userId(user.getId())
                                .name(user.getName())
                                .profileImage(user.getProfileImage())
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                request.getEmail(),
                                                request.getPassword()));
                var user = userRepository.findByEmail(request.getEmail())
                                .orElseThrow();
                var jwtToken = jwtService.generateToken(user);
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .role(user.getRole())
                                .userId(user.getId())
                                .name(user.getName())
                                .profileImage(user.getProfileImage())
                                .build();
        }
}
