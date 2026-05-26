package com.hrms.app.repository;
import com.hrms.app.model.Onboarding;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface OnboardingRepository extends JpaRepository<Onboarding, Long> {
    List<Onboarding> findByEmployeeId(Long employeeId);
}