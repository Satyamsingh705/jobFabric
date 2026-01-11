package com.jobfabric.backend.lookup;

import jakarta.persistence.*;

@Entity
@Table(name = "locations")
public class LocationOption {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, unique = true)
  private String name;

  protected LocationOption() {}

  public LocationOption(String name) {
    this.name = name;
  }

  public Long getId() {
    return id;
  }

  public String getName() {
    return name;
  }
}
