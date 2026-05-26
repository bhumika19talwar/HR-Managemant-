package com.hrms.app.controller;

import com.hrms.app.model.Document;
import com.hrms.app.repository.DocumentRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {
    @Autowired private DocumentRepository docRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Document> getAll() { return docRepo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Document> getByEmployee(@PathVariable Long empId) {
        return docRepo.findByEmployeeId(empId);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Document d = new Document();
            d.setEmployee(emp);
            d.setDocumentName(body.get("documentName").toString());
            d.setDocumentType(body.getOrDefault("documentType", "OTHER").toString());
            d.setFileName(body.getOrDefault("fileName", "").toString());
            d.setStatus("ACTIVE");
            d.setUploadDate(LocalDate.now());
            d.setUploadedBy(body.getOrDefault("uploadedBy", "HR").toString());
            if (body.get("expiryDate") != null && !body.get("expiryDate").toString().isEmpty())
                d.setExpiryDate(LocalDate.parse(body.get("expiryDate").toString()));
            return ResponseEntity.ok(docRepo.save(d));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        docRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}