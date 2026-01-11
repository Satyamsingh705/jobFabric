package com.jobfabric.backend.auth.dto;

import com.jobfabric.backend.user.Role;

public class AuthResponse {
  private boolean success;
  private String message;
  private Long id;
  private String email;
  private String fullName;
  private String phoneNumber;
  private Role role;

  public AuthResponse(boolean success, String message, Long id, String email, String fullName, String phoneNumber, Role role) {
    this.success = success;
    this.message = message;
    this.id = id;
    this.email = email;
    this.fullName = fullName;
    this.phoneNumber = phoneNumber;
    this.role = role;
  }

  public boolean isSuccess() {
    return success;
  }

  public String getMessage() {
    return message;
  }

  public Long getId() {
    return id;
  }

  public String getEmail() {
    return email;
  }

  public String getFullName() {
    return fullName;
  }

  public String getPhoneNumber() {
    return phoneNumber;
  }

  public Role getRole() {
    return role;
  }
}
