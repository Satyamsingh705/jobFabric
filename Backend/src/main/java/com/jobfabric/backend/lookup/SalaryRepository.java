package com.jobfabric.backend.lookup;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SalaryRepository extends JpaRepository<SalaryOption, Long> {
  Optional<SalaryOption> findByLabelIgnoreCase(String label);
  boolean existsByLabelIgnoreCase(String label);
}
