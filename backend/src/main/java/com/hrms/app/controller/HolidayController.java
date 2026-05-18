package com.hrms.app.controller;

import com.hrms.app.model.Holiday;
import com.hrms.app.repository.HolidayRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/holidays")
public class HolidayController {
    @Autowired private HolidayRepository repo;

    @GetMapping
    public List<Holiday> getAll() { return repo.findAll(); }

    @PostMapping
    public Holiday create(@RequestBody Holiday h) { return repo.save(h); }

    @PutMapping("/{id}")
    public ResponseEntity<Holiday> update(@PathVariable Long id, @RequestBody Holiday h) {
        return repo.findById(id).map(existing -> {
            h.setId(id); return ResponseEntity.ok(repo.save(h));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}