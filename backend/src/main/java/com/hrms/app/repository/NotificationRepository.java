package com.hrms.app.repository;
import com.hrms.app.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByEmployeeIdOrderByCreatedAtDesc(Long employeeId);
    List<Notification> findByEmployeeIdAndIsReadFalse(Long employeeId);
    long countByEmployeeIdAndIsReadFalse(Long employeeId);
}