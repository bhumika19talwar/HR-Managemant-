package com.hrms.app.repository;
import com.hrms.app.model.JobPosting;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface JobPostingRepository extends JpaRepository<JobPosting, Long> {
    List<JobPosting> findByStatus(String status);
}