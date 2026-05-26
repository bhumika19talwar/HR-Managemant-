package com.hrms.app.controller;

import com.hrms.app.model.Announcement;
import com.hrms.app.repository.AnnouncementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/announcements")
public class AnnouncementController {
    @Autowired private AnnouncementRepository repo;

    @GetMapping
    public List<Announcement> getAll() {
        return repo.findAllByOrderByPostedDateDesc();
    }

    @PostMapping
    public Announcement create(@RequestBody Announcement a) {
        a.setPostedDate(LocalDate.now());
        if (a.getIsPinned() == null) a.setIsPinned(false);
        return repo.save(a);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Announcement> update(@PathVariable Long id, @RequestBody Announcement a) {
        return repo.findById(id).map(existing -> {
            a.setId(id); return ResponseEntity.ok(repo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}