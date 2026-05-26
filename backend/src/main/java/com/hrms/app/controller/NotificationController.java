package com.hrms.app.controller;

import com.hrms.app.model.Notification;
import com.hrms.app.repository.NotificationRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    @Autowired private NotificationRepository repo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping("/employee/{empId}")
    public List<Notification> getByEmployee(@PathVariable Long empId) {
        return repo.findByEmployeeIdOrderByCreatedAtDesc(empId);
    }

    @GetMapping("/employee/{empId}/unread-count")
    public ResponseEntity<?> getUnreadCount(@PathVariable Long empId) {
        return ResponseEntity.ok(Map.of("count", repo.countByEmployeeIdAndIsReadFalse(empId)));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<?> markRead(@PathVariable Long id) {
        return repo.findById(id).map(n -> {
            n.setRead(true);
            return ResponseEntity.ok(repo.save(n));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/employee/{empId}/read-all")
    public ResponseEntity<?> markAllRead(@PathVariable Long empId) {
        List<Notification> unread = repo.findByEmployeeIdAndIsReadFalse(empId);
        unread.forEach(n -> n.setRead(true));
        repo.saveAll(unread);
        return ResponseEntity.ok(Map.of("message", "All marked as read"));
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Notification n = new Notification();
            n.setEmployee(emp);
            n.setTitle(body.get("title").toString());
            n.setMessage(body.get("message").toString());
            n.setType(body.getOrDefault("type", "GENERAL").toString());
            n.setRead(false);
            n.setCreatedAt(LocalDateTime.now());
            return ResponseEntity.ok(repo.save(n));
        }).orElse(ResponseEntity.badRequest().build());
    }
}