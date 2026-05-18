package com.hrms.app.repository;
import com.hrms.app.model.MedicalInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface MedicalInfoRepository extends JpaRepository<MedicalInfo, Long> {
    Optional<MedicalInfo> findByEmployeeId(Long employeeId);
}