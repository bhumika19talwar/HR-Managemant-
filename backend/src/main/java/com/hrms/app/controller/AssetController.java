package com.hrms.app.controller;

import com.hrms.app.model.Asset;
import com.hrms.app.repository.AssetRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/assets")
public class AssetController {
    @Autowired private AssetRepository assetRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Asset> getAll() { return assetRepo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Asset> getByEmployee(@PathVariable Long empId) {
        return assetRepo.findByEmployeeId(empId);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            Asset a = new Asset();
            a.setEmployee(emp);
            a.setAssetName(body.getOrDefault("assetName","").toString());
            a.setAssetType(body.getOrDefault("assetType","OTHER").toString());
            a.setAssetCode(body.getOrDefault("assetCode","").toString());
            a.setSerialNumber(body.getOrDefault("serialNumber","").toString());
            a.setBrand(body.getOrDefault("brand","").toString());
            a.setModel(body.getOrDefault("model","").toString());
            a.setCondition(body.getOrDefault("condition","GOOD").toString());
            a.setStatus(body.getOrDefault("status","ASSIGNED").toString());
            a.setNotes(body.getOrDefault("notes","").toString());
            if (body.get("assignedDate") != null && !body.get("assignedDate").toString().isEmpty())
                a.setAssignedDate(java.time.LocalDate.parse(body.get("assignedDate").toString()));
            return ResponseEntity.ok(assetRepo.save(a));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return assetRepo.findById(id).map(a -> {
            if (body.get("assetName") != null) a.setAssetName(body.get("assetName").toString());
            if (body.get("assetType") != null) a.setAssetType(body.get("assetType").toString());
            if (body.get("assetCode") != null) a.setAssetCode(body.get("assetCode").toString());
            if (body.get("serialNumber") != null) a.setSerialNumber(body.get("serialNumber").toString());
            if (body.get("brand") != null) a.setBrand(body.get("brand").toString());
            if (body.get("model") != null) a.setModel(body.get("model").toString());
            if (body.get("condition") != null) a.setCondition(body.get("condition").toString());
            if (body.get("status") != null) a.setStatus(body.get("status").toString());
            if (body.get("notes") != null) a.setNotes(body.get("notes").toString());
            return ResponseEntity.ok(assetRepo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        assetRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}