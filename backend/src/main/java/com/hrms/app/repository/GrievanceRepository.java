package com.hrms.app.repository;
import com.hrms.app.model.Grievance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface GrievanceRepository extends JpaRepository<Grievance, Long> {
    List<Grievance> findByEmployeeId(Long employeeId);
    List<Grievance> findByStatus(String status);
}