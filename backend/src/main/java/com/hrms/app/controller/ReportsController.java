package com.hrms.app.controller;

import com.hrms.app.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class ReportsController {
    @Autowired private EmployeeRepository empRepo;
    @Autowired private LeaveRepository leaveRepo;
    @Autowired private AttendanceRepository attendanceRepo;
    @Autowired private PayrollRepository payrollRepo;
    @Autowired private ExpenseRepository expenseRepo;
    @Autowired private AppraisalRepository appraisalRepo;
    @Autowired private GrievanceRepository grievanceRepo;
    @Autowired private TrainingRepository trainingRepo;

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        Map<String, Object> summary = new HashMap<>();
        summary.put("totalEmployees",   empRepo.count());
        summary.put("activeEmployees",  empRepo.findByStatus("ACTIVE").size());
        summary.put("totalLeaves",      leaveRepo.count());
        summary.put("pendingLeaves",    leaveRepo.findByStatus("PENDING").size());
        summary.put("totalAttendance",  attendanceRepo.count());
        summary.put("totalPayrolls",    payrollRepo.count());
        summary.put("pendingExpenses",  expenseRepo.findByStatus("PENDING").size());
        summary.put("openGrievances",   grievanceRepo.findByStatus("OPEN").size());
        summary.put("totalTrainings",   trainingRepo.count());

        double totalPayroll = payrollRepo.findAll().stream()
                .mapToDouble(p -> p.getNetSalary() != null ? p.getNetSalary() : 0).sum();
        summary.put("totalPayrollAmount", totalPayroll);

        Map<String, Long> deptCount = new HashMap<>();
        empRepo.findAll().forEach(e -> {
            if (e.getDepartment() != null)
                deptCount.merge(e.getDepartment(), 1L, Long::sum);
        });
        summary.put("departmentWise", deptCount);

        Map<String, Long> leaveByType = new HashMap<>();
        leaveRepo.findAll().forEach(l -> {
            if (l.getLeaveType() != null)
                leaveByType.merge(l.getLeaveType(), 1L, Long::sum);
        });
        summary.put("leaveByType", leaveByType);

        return summary;
    }
}