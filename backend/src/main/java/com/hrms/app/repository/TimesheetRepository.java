package com.hrms.app.repository;
import com.hrms.app.model.Timesheet;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface TimesheetRepository extends JpaRepository<Timesheet, Long> {
    List<Timesheet> findByEmployeeId(Long employeeId);
    List<Timesheet> findByStatus(String status);
}