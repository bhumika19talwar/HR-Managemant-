package com.hrms.app.repository;
import com.hrms.app.model.Shift;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ShiftRepository extends JpaRepository<Shift, Long> {}