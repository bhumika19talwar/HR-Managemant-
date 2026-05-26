package com.hrms.app.controller;

import com.hrms.app.model.Applicant;
import com.hrms.app.model.JobPosting;
import com.hrms.app.repository.ApplicantRepository;
import com.hrms.app.repository.JobPostingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/recruitment")
public class RecruitmentController {
    @Autowired private JobPostingRepository jobRepo;
    @Autowired private ApplicantRepository appRepo;

    @GetMapping("/jobs")
    public List<JobPosting> getAllJobs() { return jobRepo.findAll(); }

    @GetMapping("/jobs/open")
    public List<JobPosting> getOpenJobs() { return jobRepo.findByStatus("OPEN"); }

    @PostMapping("/jobs")
    public JobPosting createJob(@RequestBody JobPosting j) {
        j.setPostedDate(LocalDate.now());
        j.setStatus("OPEN");
        return jobRepo.save(j);
    }

    @PutMapping("/jobs/{id}")
    public ResponseEntity<JobPosting> updateJob(@PathVariable Long id, @RequestBody JobPosting j) {
        return jobRepo.findById(id).map(existing -> {
            j.setId(id); return ResponseEntity.ok(jobRepo.save(j));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id) {
        jobRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/applicants")
    public List<Applicant> getAllApplicants() { return appRepo.findAll(); }

    @GetMapping("/applicants/job/{jobId}")
    public List<Applicant> getByJob(@PathVariable Long jobId) {
        return appRepo.findByJobPostingId(jobId);
    }

    @PostMapping("/applicants")
    public ResponseEntity<?> addApplicant(@RequestBody Map<String, Object> body) {
        Long jobId = Long.valueOf(body.get("jobPostingId").toString());
        return jobRepo.findById(jobId).map(job -> {
            Applicant a = new Applicant();
            a.setJobPosting(job);
            a.setFirstName(body.get("firstName").toString());
            a.setLastName(body.get("lastName").toString());
            a.setEmail(body.get("email").toString());
            a.setPhone(body.getOrDefault("phone", "").toString());
            a.setCurrentCompany(body.getOrDefault("currentCompany", "").toString());
            a.setCurrentRole(body.getOrDefault("currentRole", "").toString());
            a.setExperienceYears(Integer.valueOf(body.getOrDefault("experienceYears", "0").toString()));
            a.setExpectedSalary(body.getOrDefault("expectedSalary", "").toString());
            a.setSource(body.getOrDefault("source", "DIRECT").toString());
            a.setStatus("APPLIED");
            a.setAppliedDate(LocalDate.now());
            return ResponseEntity.ok(appRepo.save(a));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @PutMapping("/applicants/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return appRepo.findById(id).map(a -> {
            a.setStatus(body.get("status").toString());
            if (body.get("notes") != null) a.setNotes(body.get("notes").toString());
            if (body.get("interviewDate") != null) a.setInterviewDate(LocalDate.parse(body.get("interviewDate").toString()));
            return ResponseEntity.ok(appRepo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }
}