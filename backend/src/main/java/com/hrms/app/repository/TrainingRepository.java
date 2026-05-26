package com.hrms.app.repository;
import com.hrms.app.model.Training;
import org.springframework.data.jpa.repository.JpaRepository;
public interface TrainingRepository extends JpaRepository<Training, Long> {}