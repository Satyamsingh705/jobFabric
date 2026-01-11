package com.jobfabric.backend.demo;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RootController {

  @GetMapping("/")
  public ResponseEntity<?> root() {
    return ResponseEntity.ok(Map.of(
        "status", "ok",
        "message", "JobFabric backend is running",
        "health", "/actuator/health",
        "auth", "/api/auth"
    ));
  }
}
