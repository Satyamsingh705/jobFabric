package com.jobfabric.backend.job.dto;

import java.time.Instant;

public class JobResponse {
  private Long id;
  private String title;
  private String description;
  private String location;
  private String companyName;
  private String industry;
  private Integer positions;
  private String jobType;
  private String salary;
  private Instant createdAt;

  public JobResponse(
      Long id,
      String title,
      String description,
      String location,
      String companyName,
      String industry,
      Integer positions,
      String jobType,
      String salary,
      Instant createdAt
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.location = location;
    this.companyName = companyName;
    this.industry = industry;
    this.positions = positions;
    this.jobType = jobType;
    this.salary = salary;
    this.createdAt = createdAt;
  }

  public Long getId() {
    return id;
  }

  public String getTitle() {
    return title;
  }

  public String getDescription() {
    return description;
  }

  public String getLocation() {
    return location;
  }

  public String getCompanyName() {
    return companyName;
  }

  public String getIndustry() {
    return industry;
  }

  public Integer getPositions() {
    return positions;
  }

  public String getJobType() {
    return jobType;
  }

  public String getSalary() {
    return salary;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }
}
