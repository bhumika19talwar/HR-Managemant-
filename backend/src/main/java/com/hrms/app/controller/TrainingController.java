package com.hrms.app.controller;

import com.hrms.app.model.Training;
import com.hrms.app.model.TrainingEnrollment;
import com.hrms.app.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/training")
public class TrainingController {
    @Autowired private TrainingRepository trainingRepo;
    @Autowired private TrainingEnrollmentRepository enrollRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Training> getAll() { return trainingRepo.findAll(); }

    @PostMapping
    public Training create(@RequestBody Training t) { return trainingRepo.save(t); }

    @PutMapping("/{id}")
    public ResponseEntity<Training> update(@PathVariable Long id, @RequestBody Training t) {
        return trainingRepo.findById(id).map(existing -> {
            t.setId(id); return ResponseEntity.ok(trainingRepo.save(t));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        trainingRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{trainingId}/enroll")
    public ResponseEntity<?> enroll(@PathVariable Long trainingId, @RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return trainingRepo.findById(trainingId).flatMap(t ->
                empRepo.findById(empId).map(emp -> {
                    TrainingEnrollment e = new TrainingEnrollment();
                    e.setEmployee(emp);
                    e.setTraining(t);
                    e.setStatus("ENROLLED");
                    e.setEnrolledDate(LocalDate.now());
                    return ResponseEntity.ok(enrollRepo.save(e));
                })
        ).orElse(ResponseEntity.badRequest().build());
    }

    @GetMapping("/enrollments/employee/{empId}")
    public List<TrainingEnrollment> getEnrollments(@PathVariable Long empId) {
        return enrollRepo.findByEmployeeId(empId);
    }

    @GetMapping("/enrollments/training/{trainingId}")
    public List<TrainingEnrollment> getByTraining(@PathVariable Long trainingId) {
        return enrollRepo.findByTrainingId(trainingId);
    }

    @PutMapping("/enrollments/{id}/complete")
    public ResponseEntity<?> complete(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return enrollRepo.findById(id).map(e -> {
            e.setStatus("COMPLETED");
            e.setCompletedDate(LocalDate.now());
            if (body.get("score") != null) e.setScore(Double.valueOf(body.get("score").toString()));
            if (body.get("feedback") != null) e.setFeedback(body.get("feedback").toString());
            return ResponseEntity.ok(enrollRepo.save(e));
        }).orElse(ResponseEntity.notFound().build());
    }
}