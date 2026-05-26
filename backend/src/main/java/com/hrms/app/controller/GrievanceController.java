package com.hrms.app.controller;

import com.hrms.app.model.Grievance;
import com.hrms.app.repository.GrievanceRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/grievances")
public class GrievanceController {
    @Autowired private GrievanceRepository repo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Grievance> getAll() { return repo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Grievance> getByEmployee(@PathVariable Long empId) {
        return repo.findByEmployeeId(empId);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Grievance g = new Grievance();
            g.setEmployee(emp);
            g.setSubject(body.get("subject").toString());
            g.setDescription(body.get("description").toString());
            g.setCategory(body.getOrDefault("category", "OTHER").toString());
            g.setPriority(body.getOrDefault("priority", "MEDIUM").toString());
            g.setIsAnonymous(Boolean.valueOf(body.getOrDefault("isAnonymous", "false").toString()));
            g.setStatus("OPEN");
            g.setSubmittedDate(LocalDate.now());
            return ResponseEntity.ok(repo.save(g));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/resolve")
    public ResponseEntity<?> resolve(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return repo.findById(id).map(g -> {
            g.setStatus("RESOLVED");
            g.setResolution(body.get("resolution").toString());
            g.setResolvedDate(LocalDate.now());
            return ResponseEntity.ok(repo.save(g));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<?> assign(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return repo.findById(id).map(g -> {
            g.setAssignedTo(body.get("assignedTo").toString());
            g.setStatus("IN_PROGRESS");
            return ResponseEntity.ok(repo.save(g));
        }).orElse(ResponseEntity.notFound().build());
    }
}