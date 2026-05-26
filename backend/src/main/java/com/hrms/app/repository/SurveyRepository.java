package com.hrms.app.repository;
import com.hrms.app.model.Survey;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface SurveyRepository extends JpaRepository<Survey, Long> {
    List<Survey> findByStatus(String status);
}