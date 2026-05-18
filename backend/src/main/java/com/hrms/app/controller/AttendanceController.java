package com.hrms.app.controller;

import com.hrms.app.model.Attendance;
import com.hrms.app.repository.AttendanceRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {
    @Autowired private AttendanceRepository attendanceRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Attendance> getAll() { return attendanceRepo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Attendance> getByEmployee(@PathVariable Long empId) {
        return attendanceRepo.findByEmployeeId(empId);
    }

    @PostMapping("/checkin")
    public ResponseEntity<?> checkIn(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Attendance att = new Attendance();
            att.setEmployee(emp);
            att.setDate(LocalDate.now());
            att.setCheckIn(LocalTime.now());
            att.setStatus("PRESENT");
            return ResponseEntity.ok(attendanceRepo.save(att));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/checkout")
    public ResponseEntity<?> checkOut(@PathVariable Long id) {
        return attendanceRepo.findById(id).map(att -> {
            att.setCheckOut(LocalTime.now());
            return ResponseEntity.ok(attendanceRepo.save(att));
        }).orElse(ResponseEntity.notFound().build());
    }
}