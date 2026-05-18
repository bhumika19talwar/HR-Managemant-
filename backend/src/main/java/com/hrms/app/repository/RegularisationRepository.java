package com.hrms.app.repository;
import com.hrms.app.model.AttendanceRegularisation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface RegularisationRepository extends JpaRepository<AttendanceRegularisation, Long> {
    List<AttendanceRegularisation> findByEmployeeId(Long employeeId);
    List<AttendanceRegularisation> findByStatus(String status);
}