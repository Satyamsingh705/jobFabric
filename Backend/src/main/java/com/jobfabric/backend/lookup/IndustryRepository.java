package com.jobfabric.backend.lookup;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IndustryRepository extends JpaRepository<IndustryOption, Long> {
  Optional<IndustryOption> findByNameIgnoreCase(String name);
  boolean existsByNameIgnoreCase(String name);
}
