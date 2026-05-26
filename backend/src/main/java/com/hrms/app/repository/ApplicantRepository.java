package com.hrms.app.repository;
import com.hrms.app.model.Applicant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ApplicantRepository extends JpaRepository<Applicant, Long> {
    List<Applicant> findByJobPostingId(Long jobPostingId);
    List<Applicant> findByStatus(String status);
}