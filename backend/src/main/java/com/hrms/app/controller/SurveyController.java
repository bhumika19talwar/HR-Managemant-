package com.hrms.app.controller;

import com.hrms.app.model.Survey;
import com.hrms.app.repository.SurveyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/surveys")
public class SurveyController {
    @Autowired private SurveyRepository repo;

    @GetMapping
    public List<Survey> getAll() { return repo.findAll(); }

    @GetMapping("/active")
    public List<Survey> getActive() { return repo.findByStatus("ACTIVE"); }

    @PostMapping
    public Survey create(@RequestBody Survey s) { return repo.save(s); }

    @PutMapping("/{id}")
    public ResponseEntity<Survey> update(@PathVariable Long id, @RequestBody Survey s) {
        return repo.findById(id).map(existing -> {
            s.setId(id); return ResponseEntity.ok(repo.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}