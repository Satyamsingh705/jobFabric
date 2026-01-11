package com.jobfabric.backend.job;

import com.jobfabric.backend.job.dto.CreateJobRequest;
import com.jobfabric.backend.job.dto.JobResponse;
import com.jobfabric.backend.job.dto.UpdateJobRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/jobs")
public class AdminJobController {

  private final JobRepository jobRepository;

  public AdminJobController(JobRepository jobRepository) {
    this.jobRepository = jobRepository;
  }

  @PostMapping
  public ResponseEntity<JobResponse> create(@Valid @RequestBody CreateJobRequest request) {
    Job job = new Job(
        request.getTitle(),
        request.getDescription(),
        request.getLocation(),
        request.getCompanyName(),
        request.getIndustry(),
        request.getPositions(),
        request.getJobType(),
        request.getSalary()
    );
    Job saved = jobRepository.save(job);
    return ResponseEntity.ok(JobMapper.toResponse(saved));
  }

  @PutMapping("/{id}")
  public ResponseEntity<JobResponse> update(@PathVariable Long id, @RequestBody UpdateJobRequest request) {
    Job job = jobRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Job not found"));

    if (request.getTitle() != null) job.setTitle(request.getTitle());
    if (request.getDescription() != null) job.setDescription(request.getDescription());
    if (request.getLocation() != null) job.setLocation(request.getLocation());
    if (request.getCompanyName() != null) job.setCompanyName(request.getCompanyName());
    if (request.getIndustry() != null) job.setIndustry(request.getIndustry());
    if (request.getPositions() != null) job.setPositions(request.getPositions());
    if (request.getJobType() != null) job.setJobType(request.getJobType());
    if (request.getSalary() != null) job.setSalary(request.getSalary());

    Job saved = jobRepository.save(job);
    return ResponseEntity.ok(JobMapper.toResponse(saved));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    if (!jobRepository.existsById(id)) {
      return ResponseEntity.notFound().build();
    }
    jobRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }
}
