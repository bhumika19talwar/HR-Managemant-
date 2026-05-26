package com.hrms.app.controller;

import com.hrms.app.model.Shift;
import com.hrms.app.model.ShiftAssignment;
import com.hrms.app.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/shifts")
public class ShiftController {
    @Autowired private ShiftRepository shiftRepo;
    @Autowired private ShiftAssignmentRepository assignRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Shift> getAll() { return shiftRepo.findAll(); }

    @PostMapping
    public Shift create(@RequestBody Shift s) { return shiftRepo.save(s); }

    @PutMapping("/{id}")
    public ResponseEntity<Shift> update(@PathVariable Long id, @RequestBody Shift s) {
        return shiftRepo.findById(id).map(existing -> {
            s.setId(id); return ResponseEntity.ok(shiftRepo.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        shiftRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/assign")
    public ResponseEntity<?> assign(@RequestBody Map<String, Object> body) {
        Long empId   = Long.valueOf(body.get("employeeId").toString());
        Long shiftId = Long.valueOf(body.get("shiftId").toString());
        return empRepo.findById(empId).flatMap(emp ->
                shiftRepo.findById(shiftId).map(shift -> {
                    ShiftAssignment a = new ShiftAssignment();
                    a.setEmployee(emp);
                    a.setShift(shift);
                    a.setEffectiveFrom(LocalDate.parse(body.get("effectiveFrom").toString()));
                    if (body.get("effectiveTo") != null && !body.get("effectiveTo").toString().isEmpty())
                        a.setEffectiveTo(LocalDate.parse(body.get("effectiveTo").toString()));
                    a.setAssignedBy(body.getOrDefault("assignedBy", "HR").toString());
                    return ResponseEntity.ok(assignRepo.save(a));
                })
        ).orElse(ResponseEntity.badRequest().build());
    }

    @GetMapping("/assignments")
    public List<ShiftAssignment> getAllAssignments() { return assignRepo.findAll(); }

    @GetMapping("/assignments/employee/{empId}")
    public List<ShiftAssignment> getByEmployee(@PathVariable Long empId) {
        return assignRepo.findByEmployeeId(empId);
    }
}