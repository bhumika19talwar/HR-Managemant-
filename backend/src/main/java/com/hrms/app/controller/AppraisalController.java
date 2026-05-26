package com.hrms.app.controller;

import com.hrms.app.model.Appraisal;
import com.hrms.app.repository.AppraisalRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appraisals")
public class AppraisalController {
    @Autowired private AppraisalRepository repo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Appraisal> getAll() { return repo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Appraisal> getByEmployee(@PathVariable Long empId) {
        return repo.findByEmployeeId(empId);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Appraisal a = new Appraisal();
            a.setEmployee(emp);
            a.setReviewCycle(body.getOrDefault("reviewCycle", "ANNUAL").toString());
            a.setReviewYear(Integer.valueOf(body.getOrDefault("reviewYear", "2026").toString()));
            a.setSelfRating(Double.valueOf(body.getOrDefault("selfRating", "0").toString()));
            a.setManagerRating(Double.valueOf(body.getOrDefault("managerRating", "0").toString()));
            a.setFinalRating(Double.valueOf(body.getOrDefault("finalRating", "0").toString()));
            a.setKraStatus(body.getOrDefault("kraStatus", "MEETS_EXPECTATIONS").toString());
            a.setSelfComments(body.getOrDefault("selfComments", "").toString());
            a.setManagerComments(body.getOrDefault("managerComments", "").toString());
            a.setGoals(body.getOrDefault("goals", "").toString());
            a.setStatus("COMPLETED");
            a.setReviewDate(LocalDate.now());
            a.setReviewedBy(body.getOrDefault("reviewedBy", "HR").toString());
            return ResponseEntity.ok(repo.save(a));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return repo.findById(id).map(a -> {
            if (body.get("managerRating") != null) a.setManagerRating(Double.valueOf(body.get("managerRating").toString()));
            if (body.get("finalRating")   != null) a.setFinalRating(Double.valueOf(body.get("finalRating").toString()));
            if (body.get("kraStatus")     != null) a.setKraStatus(body.get("kraStatus").toString());
            if (body.get("managerComments") != null) a.setManagerComments(body.get("managerComments").toString());
            if (body.get("status")        != null) a.setStatus(body.get("status").toString());
            return ResponseEntity.ok(repo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}