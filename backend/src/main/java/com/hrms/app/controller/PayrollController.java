package com.hrms.app.controller;

import com.hrms.app.model.Employee;
import com.hrms.app.model.Payroll;
import com.hrms.app.repository.EmployeeRepository;
import com.hrms.app.repository.PayrollRepository;
import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfWriter;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payroll")
public class PayrollController {
    @Autowired private PayrollRepository payrollRepo;
    @Autowired private EmployeeRepository empRepo;

    @GetMapping
    public List<Payroll> getAll() { return payrollRepo.findAll(); }

    @GetMapping("/employee/{empId}")
    public List<Payroll> getByEmployee(@PathVariable Long empId) {
        return payrollRepo.findByEmployeeId(empId);
    }

    @PostMapping("/generate")
    public ResponseEntity<?> generate(@RequestBody Map<String, Object> body) {
        Long empId = Long.valueOf(body.get("employeeId").toString());
        return empRepo.findById(empId).map(emp -> {
            double basic      = emp.getSalary() != null ? emp.getSalary() : 0;
            double hra        = basic * 0.40;
            double allowances = basic * 0.10;
            double deductions = basic * 0.12;
            double net        = basic + hra + allowances - deductions;

            Payroll payroll = new Payroll();
            payroll.setEmployee(emp);
            payroll.setBasicSalary(basic);
            payroll.setHra(hra);
            payroll.setAllowances(allowances);
            payroll.setDeductions(deductions);
            payroll.setNetSalary(net);
            payroll.setMonth(body.get("month").toString());
            payroll.setGeneratedDate(LocalDate.now());
            payroll.setStatus("GENERATED");
            return ResponseEntity.ok(payrollRepo.save(payroll));
        }).orElse(ResponseEntity.badRequest().build());
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPayslip(@PathVariable Long id) throws Exception {
        Payroll p   = payrollRepo.findById(id).orElseThrow();
        Employee emp = p.getEmployee();

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document doc = new Document();
        PdfWriter.getInstance(doc, out);
        doc.open();

        doc.add(new Paragraph("===== HRMS Pro - Payslip ====="));
        doc.add(new Paragraph("Month: "       + p.getMonth()));
        doc.add(new Paragraph("Employee: "    + emp.getFirstName() + " " + emp.getLastName()));
        doc.add(new Paragraph("Department: "  + emp.getDepartment()));
        doc.add(new Paragraph("Designation: " + emp.getDesignation()));
        doc.add(new Paragraph(" "));
        doc.add(new Paragraph("Basic Salary:  Rs. " + p.getBasicSalary()));
        doc.add(new Paragraph("HRA:           Rs. " + p.getHra()));
        doc.add(new Paragraph("Allowances:    Rs. " + p.getAllowances()));
        doc.add(new Paragraph("Deductions:    Rs. " + p.getDeductions()));
        doc.add(new Paragraph("--------------------------------"));
        doc.add(new Paragraph("NET SALARY:    Rs. " + p.getNetSalary()));
        doc.close();

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=payslip_" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(out.toByteArray());
    }

    @GetMapping("/export/excel")
    public ResponseEntity<byte[]> exportExcel() throws Exception {
        List<Payroll> payrolls = payrollRepo.findAll();
        Workbook wb    = new XSSFWorkbook();
        Sheet sheet    = wb.createSheet("Payroll");
        Row header     = sheet.createRow(0);
        String[] cols  = {"ID","Employee","Month","Basic","HRA","Allowances","Deductions","Net"};
        for (int i = 0; i < cols.length; i++) header.createCell(i).setCellValue(cols[i]);

        int r = 1;
        for (Payroll p : payrolls) {
            Row row = sheet.createRow(r++);
            row.createCell(0).setCellValue(p.getId());
            row.createCell(1).setCellValue(p.getEmployee().getFirstName() + " " + p.getEmployee().getLastName());
            row.createCell(2).setCellValue(p.getMonth());
            row.createCell(3).setCellValue(p.getBasicSalary());
            row.createCell(4).setCellValue(p.getHra());
            row.createCell(5).setCellValue(p.getAllowances());
            row.createCell(6).setCellValue(p.getDeductions());
            row.createCell(7).setCellValue(p.getNetSalary());
        }

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        wb.write(out);
        wb.close();

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=payroll.xlsx")
                .contentType(MediaType.parseMediaType(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .body(out.toByteArray());
    }
}