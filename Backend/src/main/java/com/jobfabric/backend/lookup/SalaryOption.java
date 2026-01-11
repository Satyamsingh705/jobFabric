package com.jobfabric.backend.lookup;

import jakarta.persistence.*;

@Entity
@Table(name = "salary_options")
public class SalaryOption {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, unique = true)
  private String label;

  protected SalaryOption() {}

  public SalaryOption(String label) {
    this.label = label;
  }

  public Long getId() {
    return id;
  }

  public String getLabel() {
    return label;
  }
}
