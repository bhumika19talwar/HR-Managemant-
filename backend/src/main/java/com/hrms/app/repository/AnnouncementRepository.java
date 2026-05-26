package com.hrms.app.repository;
import com.hrms.app.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findAllByOrderByPostedDateDesc();
    List<Announcement> findByTargetDepartmentOrTargetDepartment(String dept, String all);
}