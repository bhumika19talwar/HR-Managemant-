package com.hrms.app.controller;

import com.hrms.app.model.Expense;
import com.hrms.app.repository.ExpenseRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {
    @Autowired private ExpenseRepository expRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Expense> getAll() { return expRepo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Expense> getByEmployee(@PathVariable Long empId) {
        return expRepo.findByEmployeeId(empId);
    }

    @GetMapping("/pending")
    public List<Expense> getPending() { return expRepo.findByStatus("PENDING"); }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Expense e = new Expense();
            e.setEmployee(emp);
            e.setTitle(body.get("title").toString());
            e.setCategory(body.getOrDefault("category", "OTHER").toString());
            e.setAmount(Double.valueOf(body.get("amount").toString()));
            e.setExpenseDate(LocalDate.parse(body.get("expenseDate").toString()));
            e.setDescription(body.getOrDefault("description", "").toString());
            e.setStatus("PENDING");
            e.setSubmittedDate(LocalDate.now());
            return ResponseEntity.ok(expRepo.save(e));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        return expRepo.findById(id).map(e -> {
            e.setStatus("APPROVED");
            return ResponseEntity.ok(expRepo.save(e));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return expRepo.findById(id).map(e -> {
            e.setStatus("REJECTED");
            e.setRemarks(body.getOrDefault("remarks", "").toString());
            return ResponseEntity.ok(expRepo.save(e));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/reimburse")
    public ResponseEntity<?> reimburse(@PathVariable Long id) {
        return expRepo.findById(id).map(e -> {
            e.setStatus("REIMBURSED");
            return ResponseEntity.ok(expRepo.save(e));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        expRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}