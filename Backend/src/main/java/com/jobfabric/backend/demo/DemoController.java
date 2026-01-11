package com.jobfabric.backend.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class DemoController {

  @GetMapping("/user/ping")
  public ResponseEntity<String> userPing() {
    return ResponseEntity.ok("user ok");
  }

  @PreAuthorize("hasRole('ADMIN')")
  @GetMapping("/admin/ping")
  public ResponseEntity<String> adminPing() {
    return ResponseEntity.ok("admin ok");
  }
}
