package com.jobfabric.backend.job;

import com.jobfabric.backend.job.dto.JobResponse;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

  private final JobRepository jobRepository;

  public JobController(JobRepository jobRepository) {
    this.jobRepository = jobRepository;
  }

  @GetMapping
  public ResponseEntity<List<JobResponse>> list(
      @RequestParam(required = false) String location,
      @RequestParam(required = false) String industry,
      @RequestParam(required = false) String salary) {
    var jobs = jobRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream()
        .filter(job -> location == null || location.isBlank() || job.getLocation().equalsIgnoreCase(location))
        .filter(job -> industry == null || industry.isBlank() || job.getIndustry().equalsIgnoreCase(industry))
        .filter(job -> salary == null || salary.isBlank() || job.getSalary().equalsIgnoreCase(salary))
        .map(JobMapper::toResponse)
        .toList();
    return ResponseEntity.ok(jobs);
  }

  @GetMapping("/{id}")
  public ResponseEntity<JobResponse> get(@PathVariable Long id) {
    Job job = jobRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Job not found"));
    return ResponseEntity.ok(JobMapper.toResponse(job));
  }
}
