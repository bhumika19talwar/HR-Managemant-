package com.hrms.app.controller;

import com.hrms.app.model.Timesheet;
import com.hrms.app.repository.TimesheetRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/timesheets")
public class TimesheetController {
    @Autowired private TimesheetRepository repo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Timesheet> getAll() { return repo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Timesheet> getByEmployee(@PathVariable Long empId) {
        return repo.findByEmployeeId(empId);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Timesheet t = new Timesheet();
            t.setEmployee(emp);
            t.setDate(LocalDate.parse(body.get("date").toString()));
            t.setProjectName(body.get("projectName").toString());
            t.setTaskDescription(body.get("taskDescription").toString());
            t.setHoursWorked(Double.valueOf(body.get("hoursWorked").toString()));
            t.setTaskType(body.getOrDefault("taskType", "DEVELOPMENT").toString());
            t.setIsBillable(Boolean.valueOf(body.getOrDefault("isBillable", "true").toString()));
            t.setStatus("SUBMITTED");
            return ResponseEntity.ok(repo.save(t));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        return repo.findById(id).map(t -> {
            t.setStatus("APPROVED");
            return ResponseEntity.ok(repo.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Long id) {
        return repo.findById(id).map(t -> {
            t.setStatus("REJECTED");
            return ResponseEntity.ok(repo.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}