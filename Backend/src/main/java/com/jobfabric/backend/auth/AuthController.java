package com.jobfabric.backend.auth;

import com.jobfabric.backend.auth.dto.AuthResponse;
import com.jobfabric.backend.auth.dto.LoginRequest;
import com.jobfabric.backend.auth.dto.RegisterRequest;
import com.jobfabric.backend.security.CookieService;
import com.jobfabric.backend.user.User;
import com.jobfabric.backend.user.UserRepository;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final AuthService authService;
  private final CookieService cookieService;
  private final UserRepository userRepository;

  public AuthController(AuthService authService, CookieService cookieService, UserRepository userRepository) {
    this.authService = authService;
    this.cookieService = cookieService;
    this.userRepository = userRepository;
  }

  @PostMapping("/register")
  public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
    User user = authService.register(request);
    return ResponseEntity.ok(
        new AuthResponse(
            true,
            "Registered successfully",
            user.getId(),
            user.getEmail(),
            user.getFullName(),
            user.getPhoneNumber(),
            user.getRole()
        )
    );
  }

  @PostMapping("/login")
  public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request, HttpServletResponse response) {
    User user = authService.authenticate(request);
    String token = authService.createAccessToken(user);

    response.addHeader("Set-Cookie", cookieService.buildAuthCookie(token).toString());

    return ResponseEntity.ok(
      new AuthResponse(
        true,
        "Login successful",
        user.getId(),
        user.getEmail(),
        user.getFullName(),
        user.getPhoneNumber(),
        user.getRole()
      )
    );
  }

  @PostMapping("/logout")
  public ResponseEntity<Void> logout(HttpServletResponse response) {
    response.addHeader("Set-Cookie", cookieService.clearAuthCookie().toString());
    return ResponseEntity.noContent().build();
  }

  @GetMapping("/me")
  public ResponseEntity<AuthResponse> me(Authentication authentication) {
    if (authentication == null || !authentication.isAuthenticated()) {
      return ResponseEntity.status(401).build();
    }

    String email = String.valueOf(authentication.getPrincipal());
    User user = userRepository
        .findByEmailIgnoreCase(email)
        .orElseThrow(() -> new IllegalArgumentException("User not found"));

    return ResponseEntity.ok(
        new AuthResponse(
            true,
            "Authenticated",
            user.getId(),
            user.getEmail(),
            user.getFullName(),
            user.getPhoneNumber(),
            user.getRole()
        )
    );
  }
}
