package com.jobfabric.backend.lookup.dto;

public class LookupResponse {
  private Long id;
  private String value;

  public LookupResponse(Long id, String value) {
    this.id = id;
    this.value = value;
  }

  public Long getId() {
    return id;
  }

  public String getValue() {
    return value;
  }
}
