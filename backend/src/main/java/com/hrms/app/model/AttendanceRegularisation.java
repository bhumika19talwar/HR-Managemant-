package com.hrms.app.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "attendance_regularisation")
public class AttendanceRegularisation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    private LocalDate date;
    private LocalTime requestedCheckIn;
    private LocalTime requestedCheckOut;
    private String reason;
    private String status; // PENDING, APPROVED, REJECTED
    private LocalDate appliedDate;
    private String reviewedBy;

    public AttendanceRegularisation() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public LocalTime getRequestedCheckIn() { return requestedCheckIn; }
    public void setRequestedCheckIn(LocalTime requestedCheckIn) { this.requestedCheckIn = requestedCheckIn; }
    public LocalTime getRequestedCheckOut() { return requestedCheckOut; }
    public void setRequestedCheckOut(LocalTime requestedCheckOut) { this.requestedCheckOut = requestedCheckOut; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDate getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDate appliedDate) { this.appliedDate = appliedDate; }
    public String getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(String reviewedBy) { this.reviewedBy = reviewedBy; }
}