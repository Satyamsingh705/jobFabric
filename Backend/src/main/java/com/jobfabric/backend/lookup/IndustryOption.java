package com.jobfabric.backend.lookup;

import jakarta.persistence.*;

@Entity
@Table(name = "industries")
public class IndustryOption {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, unique = true)
  private String name;

  protected IndustryOption() {}

  public IndustryOption(String name) {
    this.name = name;
  }

  public Long getId() {
    return id;
  }

  public String getName() {
    return name;
  }
}
