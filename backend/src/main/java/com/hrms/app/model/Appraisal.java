package com.hrms.app.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "appraisals")
public class Appraisal {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    private String reviewCycle; // Q1, Q2, Q3, Q4, ANNUAL
    private Integer reviewYear;
    private Double selfRating;
    private Double managerRating;
    private Double finalRating;
    private String kraStatus; // EXCELLENT, GOOD, MEETS_EXPECTATIONS, NEEDS_IMPROVEMENT
    private String selfComments;
    private String managerComments;
    private String goals;
    private String status; // PENDING, IN_PROGRESS, COMPLETED
    private LocalDate reviewDate;
    private String reviewedBy;

    public Appraisal() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }
    public String getReviewCycle() { return reviewCycle; }
    public void setReviewCycle(String reviewCycle) { this.reviewCycle = reviewCycle; }
    public Integer getReviewYear() { return reviewYear; }
    public void setReviewYear(Integer reviewYear) { this.reviewYear = reviewYear; }
    public Double getSelfRating() { return selfRating; }
    public void setSelfRating(Double selfRating) { this.selfRating = selfRating; }
    public Double getManagerRating() { return managerRating; }
    public void setManagerRating(Double managerRating) { this.managerRating = managerRating; }
    public Double getFinalRating() { return finalRating; }
    public void setFinalRating(Double finalRating) { this.finalRating = finalRating; }
    public String getKraStatus() { return kraStatus; }
    public void setKraStatus(String kraStatus) { this.kraStatus = kraStatus; }
    public String getSelfComments() { return selfComments; }
    public void setSelfComments(String selfComments) { this.selfComments = selfComments; }
    public String getManagerComments() { return managerComments; }
    public void setManagerComments(String managerComments) { this.managerComments = managerComments; }
    public String getGoals() { return goals; }
    public void setGoals(String goals) { this.goals = goals; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDate getReviewDate() { return reviewDate; }
    public void setReviewDate(LocalDate reviewDate) { this.reviewDate = reviewDate; }
    public String getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(String reviewedBy) { this.reviewedBy = reviewedBy; }
}