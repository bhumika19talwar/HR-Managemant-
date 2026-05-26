package com.hrms.app.controller;

import com.hrms.app.model.AuditLog;
import com.hrms.app.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/audit-logs")
public class AuditLogController {
    @Autowired private AuditLogRepository repo;

    @GetMapping
    public List<AuditLog> getAll() { return repo.findTop100ByOrderByTimestampDesc(); }

    @GetMapping("/user/{username}")
    public List<AuditLog> getByUser(@PathVariable String username) {
        return repo.findByUsername(username);
    }
}