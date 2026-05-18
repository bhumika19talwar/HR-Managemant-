package com.hrms.app.controller;

import com.hrms.app.model.LeaveRequest;
import com.hrms.app.repository.LeaveRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {
    @Autowired private LeaveRepository leaveRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<LeaveRequest> getAll() { return leaveRepo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<LeaveRequest> getByEmployee(@PathVariable Long empId) {
        return leaveRepo.findByEmployeeId(empId);
    }

    @GetMapping("/pending")
    public List<LeaveRequest> getPending() { return leaveRepo.findByStatus("PENDING"); }

    @PostMapping
    public ResponseEntity<?> apply(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            LeaveRequest leave = new LeaveRequest();
            leave.setEmployee(emp);
            leave.setFromDate(LocalDate.parse(body.get("fromDate").toString()));
            leave.setToDate(LocalDate.parse(body.get("toDate").toString()));
            leave.setLeaveType(body.get("leaveType").toString());
            leave.setReason(body.get("reason").toString());
            leave.setStatus("PENDING");
            leave.setAppliedDate(LocalDate.now());
            return ResponseEntity.ok(leaveRepo.save(leave));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        return leaveRepo.findById(id).map(l -> {
            l.setStatus("APPROVED");
            return ResponseEntity.ok(leaveRepo.save(l));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Long id) {
        return leaveRepo.findById(id).map(l -> {
            l.setStatus("REJECTED");
            return ResponseEntity.ok(leaveRepo.save(l));
        }).orElse(ResponseEntity.notFound().build());
    }
}