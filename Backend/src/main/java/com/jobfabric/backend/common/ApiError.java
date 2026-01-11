package com.jobfabric.backend.common;

import java.time.Instant;
import java.util.Map;

public class ApiError {
  private final Instant timestamp = Instant.now();
  private final int status;
  private final String message;
  private final Map<String, String> errors;

  public ApiError(int status, String message) {
    this.status = status;
    this.message = message;
    this.errors = null;
  }

  public ApiError(int status, String message, Map<String, String> errors) {
    this.status = status;
    this.message = message;
    this.errors = errors;
  }

  public Instant getTimestamp() {
    return timestamp;
  }

  public int getStatus() {
    return status;
  }

  public String getMessage() {
    return message;
  }

  public Map<String, String> getErrors() {
    return errors;
  }
}
