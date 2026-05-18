package com.hrms.app.controller;

import com.hrms.app.model.AttendanceRegularisation;
import com.hrms.app.repository.RegularisationRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/regularisation")
public class RegularisationController {
    @Autowired private RegularisationRepository repo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<AttendanceRegularisation> getAll() { return repo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<AttendanceRegularisation> getByEmployee(@PathVariable Long empId) {
        return repo.findByEmployeeId(empId);
    }

    @GetMapping("/pending")
    public List<AttendanceRegularisation> getPending() { return repo.findByStatus("PENDING"); }

    @PostMapping
    public ResponseEntity<?> apply(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            AttendanceRegularisation r = new AttendanceRegularisation();
            r.setEmployee(emp);
            r.setDate(LocalDate.parse(body.get("date").toString()));
            r.setRequestedCheckIn(LocalTime.parse(body.get("requestedCheckIn").toString()));
            r.setRequestedCheckOut(LocalTime.parse(body.get("requestedCheckOut").toString()));
            r.setReason(body.get("reason").toString());
            r.setStatus("PENDING");
            r.setAppliedDate(LocalDate.now());
            return ResponseEntity.ok(repo.save(r));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        return repo.findById(id).map(r -> {
            r.setStatus("APPROVED");
            return ResponseEntity.ok(repo.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Long id) {
        return repo.findById(id).map(r -> {
            r.setStatus("REJECTED");
            return ResponseEntity.ok(repo.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }
}