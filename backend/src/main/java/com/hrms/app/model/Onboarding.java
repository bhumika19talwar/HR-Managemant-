package com.hrms.app.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "onboarding")
public class Onboarding {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    private Boolean offerLetterSigned;
    private Boolean idProofSubmitted;
    private Boolean bankDetailsSubmitted;
    private Boolean laptopAssigned;
    private Boolean emailCreated;
    private Boolean accessCardIssued;
    private Boolean inductionCompleted;
    private Boolean hrMeetingDone;
    private Boolean itSetupDone;
    private Boolean policiesAcknowledged;
    private String status; // IN_PROGRESS, COMPLETED
    private LocalDate joiningDate;
    private String assignedBuddy;
    private String notes;

    public Onboarding() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }
    public Boolean getOfferLetterSigned() { return offerLetterSigned; }
    public void setOfferLetterSigned(Boolean v) { this.offerLetterSigned = v; }
    public Boolean getIdProofSubmitted() { return idProofSubmitted; }
    public void setIdProofSubmitted(Boolean v) { this.idProofSubmitted = v; }
    public Boolean getBankDetailsSubmitted() { return bankDetailsSubmitted; }
    public void setBankDetailsSubmitted(Boolean v) { this.bankDetailsSubmitted = v; }
    public Boolean getLaptopAssigned() { return laptopAssigned; }
    public void setLaptopAssigned(Boolean v) { this.laptopAssigned = v; }
    public Boolean getEmailCreated() { return emailCreated; }
    public void setEmailCreated(Boolean v) { this.emailCreated = v; }
    public Boolean getAccessCardIssued() { return accessCardIssued; }
    public void setAccessCardIssued(Boolean v) { this.accessCardIssued = v; }
    public Boolean getInductionCompleted() { return inductionCompleted; }
    public void setInductionCompleted(Boolean v) { this.inductionCompleted = v; }
    public Boolean getHrMeetingDone() { return hrMeetingDone; }
    public void setHrMeetingDone(Boolean v) { this.hrMeetingDone = v; }
    public Boolean getItSetupDone() { return itSetupDone; }
    public void setItSetupDone(Boolean v) { this.itSetupDone = v; }
    public Boolean getPoliciesAcknowledged() { return policiesAcknowledged; }
    public void setPoliciesAcknowledged(Boolean v) { this.policiesAcknowledged = v; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDate getJoiningDate() { return joiningDate; }
    public void setJoiningDate(LocalDate joiningDate) { this.joiningDate = joiningDate; }
    public String getAssignedBuddy() { return assignedBuddy; }
    public void setAssignedBuddy(String assignedBuddy) { this.assignedBuddy = assignedBuddy; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}