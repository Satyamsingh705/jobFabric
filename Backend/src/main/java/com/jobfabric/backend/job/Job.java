package com.jobfabric.backend.job;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "jobs")
public class Job {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;

  @Column(nullable = false, length = 8000)
  private String description;

  @Column(nullable = false)
  private String location;

  @Column(nullable = true)
  private String companyName;

  @Column(nullable = true)
  private String industry;

  @Column(nullable = true)
  private Integer positions;

  @Column(nullable = true)
  private String jobType; // Full-time / Part-time / Internship

  @Column(nullable = true)
  private String salary; // Keep as string for flexibility (e.g. "12 LPA")

  @Column(nullable = false)
  private Instant createdAt = Instant.now();

  protected Job() {}

  public Job(
      String title,
      String description,
      String location,
      String companyName,
      String industry,
      Integer positions,
      String jobType,
      String salary
  ) {
    this.title = title;
    this.description = description;
    this.location = location;
    this.companyName = companyName;
    this.industry = industry;
    this.positions = positions;
    this.jobType = jobType;
    this.salary = salary;
  }

  public Long getId() {
    return id;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public String getLocation() {
    return location;
  }

  public void setLocation(String location) {
    this.location = location;
  }

  public String getCompanyName() {
    return companyName;
  }

  public void setCompanyName(String companyName) {
    this.companyName = companyName;
  }

  public String getIndustry() {
    return industry;
  }

  public void setIndustry(String industry) {
    this.industry = industry;
  }

  public Integer getPositions() {
    return positions;
  }

  public void setPositions(Integer positions) {
    this.positions = positions;
  }

  public String getJobType() {
    return jobType;
  }

  public void setJobType(String jobType) {
    this.jobType = jobType;
  }

  public String getSalary() {
    return salary;
  }

  public void setSalary(String salary) {
    this.salary = salary;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }
}
