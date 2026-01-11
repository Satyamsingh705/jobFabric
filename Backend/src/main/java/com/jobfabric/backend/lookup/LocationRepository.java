package com.jobfabric.backend.lookup;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LocationRepository extends JpaRepository<LocationOption, Long> {
  Optional<LocationOption> findByNameIgnoreCase(String name);
  boolean existsByNameIgnoreCase(String name);
}
