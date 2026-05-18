package com.hrms.app.controller;

import com.hrms.app.model.MedicalInfo;
import com.hrms.app.repository.MedicalInfoRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/medical")
public class MedicalInfoController {
    @Autowired private MedicalInfoRepository medRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping("/employee/{empId}")
    public ResponseEntity<?> getByEmployee(@PathVariable Long empId) {
        return medRepo.findByEmployeeId(empId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/employee/{empId}")
    public ResponseEntity<?> saveOrUpdate(@PathVariable Long empId, @RequestBody MedicalInfo info) {
        return empRepo.findById(empId).map(emp -> {
            MedicalInfo existing = medRepo.findByEmployeeId(empId).orElse(new MedicalInfo());
            existing.setEmployee(emp);
            existing.setBloodGroup(info.getBloodGroup());
            existing.setAllergies(info.getAllergies());
            existing.setChronicConditions(info.getChronicConditions());
            existing.setMedications(info.getMedications());
            existing.setEmergencyContactName(info.getEmergencyContactName());
            existing.setEmergencyContactPhone(info.getEmergencyContactPhone());
            existing.setEmergencyContactRelation(info.getEmergencyContactRelation());
            existing.setInsuranceProvider(info.getInsuranceProvider());
            existing.setInsurancePolicyNumber(info.getInsurancePolicyNumber());
            existing.setDoctorName(info.getDoctorName());
            existing.setDoctorPhone(info.getDoctorPhone());
            existing.setNotes(info.getNotes());
            return ResponseEntity.ok(medRepo.save(existing));
        }).orElse(ResponseEntity.badRequest().build());
    }
}