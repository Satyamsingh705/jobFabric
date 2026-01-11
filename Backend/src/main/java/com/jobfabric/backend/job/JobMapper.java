package com.jobfabric.backend.job;

import com.jobfabric.backend.job.dto.JobResponse;

public final class JobMapper {
  private JobMapper() {}

  public static JobResponse toResponse(Job job) {
    return new JobResponse(
        job.getId(),
        job.getTitle(),
        job.getDescription(),
        job.getLocation(),
        job.getCompanyName(),
        job.getIndustry(),
        job.getPositions(),
        job.getJobType(),
        job.getSalary(),
        job.getCreatedAt()
    );
  }
}
