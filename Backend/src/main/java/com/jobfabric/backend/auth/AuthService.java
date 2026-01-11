package com.jobfabric.backend.auth;

import com.jobfabric.backend.auth.dto.LoginRequest;
import com.jobfabric.backend.auth.dto.RegisterRequest;
import com.jobfabric.backend.security.JwtService;
import com.jobfabric.backend.user.Role;
import com.jobfabric.backend.user.User;
import com.jobfabric.backend.user.UserRepository;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;
  private final String initialAdminEmail;

  public AuthService(
      UserRepository userRepository,
      PasswordEncoder passwordEncoder,
      JwtService jwtService,
      @Value("${app.admin.initial-email:}") String initialAdminEmail
  ) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
    this.initialAdminEmail = initialAdminEmail == null ? "" : initialAdminEmail.trim().toLowerCase();
  }

  public User register(RegisterRequest request) {
    String email = normalizeEmail(request.getEmail());

    if (userRepository.existsByEmailIgnoreCase(email)) {
      throw new IllegalArgumentException("Email already registered");
    }

    String passwordHash = passwordEncoder.encode(request.getPassword());

    Role requestedRole = request.getRole();
    Role role = requestedRole == null ? Role.STUDENT : requestedRole;

    // Dev-friendly bootstrap: if email matches configured initial admin email, force ADMIN.
    if (!initialAdminEmail.isBlank() && email.equalsIgnoreCase(initialAdminEmail)) {
      role = Role.ADMIN;
    }

    User user = new User(
        email,
        Objects.requireNonNullElse(request.getFullName(), "").trim(),
        request.getPhoneNumber() == null ? null : request.getPhoneNumber().trim(),
        passwordHash,
        role
    );
    return userRepository.save(user);
  }

  public User authenticate(LoginRequest request) {
    String email = normalizeEmail(request.getEmail());

    User user = userRepository.findByEmailIgnoreCase(email)
        .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
      throw new IllegalArgumentException("Invalid email or password");
    }

    // Dev-friendly bootstrap: if email matches configured initial admin email, ensure ADMIN on login.
    if (!initialAdminEmail.isBlank() && email.equalsIgnoreCase(initialAdminEmail) && user.getRole() != Role.ADMIN) {
      user.setRole(Role.ADMIN);
      user = userRepository.save(user);
    }

    return user;
  }

  public String createAccessToken(User user) {
    return jwtService.createAccessToken(user.getEmail(), user.getRole());
  }

  private static String normalizeEmail(String email) {
    String value = Objects.requireNonNull(email, "email").trim().toLowerCase();
    if (value.isBlank()) {
      throw new IllegalArgumentException("Email is required");
    }
    return value;
  }
}
