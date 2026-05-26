package com.hrms.app.repository;
import com.hrms.app.model.Appraisal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface AppraisalRepository extends JpaRepository<Appraisal, Long> {
    List<Appraisal> findByEmployeeId(Long employeeId);
    List<Appraisal> findByReviewYear(Integer year);
}