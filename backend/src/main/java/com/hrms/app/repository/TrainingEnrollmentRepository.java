package com.hrms.app.repository;
import com.hrms.app.model.TrainingEnrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface TrainingEnrollmentRepository extends JpaRepository<TrainingEnrollment, Long> {
    List<TrainingEnrollment> findByEmployeeId(Long employeeId);
    List<TrainingEnrollment> findByTrainingId(Long trainingId);
}