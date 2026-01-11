package com.jobfabric.backend.lookup;

import com.jobfabric.backend.lookup.dto.CreateLookupRequest;
import com.jobfabric.backend.lookup.dto.LookupResponse;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class LookupController {

  private final LocationRepository locationRepository;
  private final IndustryRepository industryRepository;
  private final SalaryRepository salaryRepository;

  public LookupController(
      LocationRepository locationRepository,
      IndustryRepository industryRepository,
      SalaryRepository salaryRepository
  ) {
    this.locationRepository = locationRepository;
    this.industryRepository = industryRepository;
    this.salaryRepository = salaryRepository;
  }

  // Public read
  @GetMapping("/locations")
  public ResponseEntity<List<LookupResponse>> listLocations() {
    return ResponseEntity.ok(
        locationRepository.findAll().stream().map(l -> new LookupResponse(l.getId(), l.getName())).toList()
    );
  }

  @GetMapping("/industries")
  public ResponseEntity<List<LookupResponse>> listIndustries() {
    return ResponseEntity.ok(
        industryRepository.findAll().stream().map(i -> new LookupResponse(i.getId(), i.getName())).toList()
    );
  }

  @GetMapping("/salaries")
  public ResponseEntity<List<LookupResponse>> listSalaries() {
    return ResponseEntity.ok(
        salaryRepository.findAll().stream().map(s -> new LookupResponse(s.getId(), s.getLabel())).toList()
    );
  }

  // Admin write
  @PostMapping("/admin/locations")
  public ResponseEntity<LookupResponse> createLocation(@Valid @RequestBody CreateLookupRequest request) {
    String value = request.getValue().trim();
    if (locationRepository.existsByNameIgnoreCase(value)) {
      throw new IllegalArgumentException("Location already exists");
    }
    var saved = locationRepository.save(new LocationOption(value));
    return ResponseEntity.ok(new LookupResponse(saved.getId(), saved.getName()));
  }

  @DeleteMapping("/admin/locations/{id}")
  public ResponseEntity<Void> deleteLocation(@PathVariable Long id) {
    if (!locationRepository.existsById(id)) return ResponseEntity.notFound().build();
    locationRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  @PostMapping("/admin/industries")
  public ResponseEntity<LookupResponse> createIndustry(@Valid @RequestBody CreateLookupRequest request) {
    String value = request.getValue().trim();
    if (industryRepository.existsByNameIgnoreCase(value)) {
      throw new IllegalArgumentException("Industry already exists");
    }
    var saved = industryRepository.save(new IndustryOption(value));
    return ResponseEntity.ok(new LookupResponse(saved.getId(), saved.getName()));
  }

  @DeleteMapping("/admin/industries/{id}")
  public ResponseEntity<Void> deleteIndustry(@PathVariable Long id) {
    if (!industryRepository.existsById(id)) return ResponseEntity.notFound().build();
    industryRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  @PostMapping("/admin/salaries")
  public ResponseEntity<LookupResponse> createSalary(@Valid @RequestBody CreateLookupRequest request) {
    String value = request.getValue().trim();
    if (salaryRepository.existsByLabelIgnoreCase(value)) {
      throw new IllegalArgumentException("Salary option already exists");
    }
    var saved = salaryRepository.save(new SalaryOption(value));
    return ResponseEntity.ok(new LookupResponse(saved.getId(), saved.getLabel()));
  }

  @DeleteMapping("/admin/salaries/{id}")
  public ResponseEntity<Void> deleteSalary(@PathVariable Long id) {
    if (!salaryRepository.existsById(id)) return ResponseEntity.notFound().build();
    salaryRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }
}
