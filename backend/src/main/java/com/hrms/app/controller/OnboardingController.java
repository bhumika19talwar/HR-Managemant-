package com.hrms.app.controller;

import com.hrms.app.model.Onboarding;
import com.hrms.app.repository.OnboardingRepository;
import com.hrms.app.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/onboarding")
public class OnboardingController {
    @Autowired private OnboardingRepository repo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Onboarding> getAll() { return repo.findAll(); }

    @GetMapping("/employee/{empId}")
    public ResponseEntity<?> getByEmployee(@PathVariable Long empId) {
        return repo.findByEmployeeId(empId).stream().findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/employee/{empId}")
    public ResponseEntity<?> createOrUpdate(@PathVariable Long empId, @RequestBody Onboarding onboarding) {
        return empRepo.findById(empId).map(emp -> {
            Onboarding existing = repo.findByEmployeeId(empId).stream().findFirst().orElse(new Onboarding());
            existing.setEmployee(emp);
            existing.setOfferLetterSigned(onboarding.getOfferLetterSigned());
            existing.setIdProofSubmitted(onboarding.getIdProofSubmitted());
            existing.setBankDetailsSubmitted(onboarding.getBankDetailsSubmitted());
            existing.setLaptopAssigned(onboarding.getLaptopAssigned());
            existing.setEmailCreated(onboarding.getEmailCreated());
            existing.setAccessCardIssued(onboarding.getAccessCardIssued());
            existing.setInductionCompleted(onboarding.getInductionCompleted());
            existing.setHrMeetingDone(onboarding.getHrMeetingDone());
            existing.setItSetupDone(onboarding.getItSetupDone());
            existing.setPoliciesAcknowledged(onboarding.getPoliciesAcknowledged());
            existing.setJoiningDate(onboarding.getJoiningDate());
            existing.setAssignedBuddy(onboarding.getAssignedBuddy());
            existing.setNotes(onboarding.getNotes());
            existing.setStatus(onboarding.getStatus());
            return ResponseEntity.ok(repo.save(existing));
        }).orElse(ResponseEntity.badRequest().build());
    }
}