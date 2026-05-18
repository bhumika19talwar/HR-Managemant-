package com.hrms.app;

import com.hrms.app.model.*;
import com.hrms.app.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Component
@Order(2)
public class DataSeeder implements CommandLineRunner {

    @Autowired private EmployeeRepository empRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private LeaveRepository leaveRepo;
    @Autowired private AttendanceRepository attendanceRepo;
    @Autowired private PayrollRepository payrollRepo;
    @Autowired private AssetRepository assetRepo;
    @Autowired private MedicalInfoRepository medRepo;
    @Autowired private RegularisationRepository regRepo;
    @Autowired private PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        if (empRepo.count() > 0) return; // Skip if data already exists

        // ── Employees ──────────────────────────────────────────
        List<Employee> employees = List.of(
                createEmp("Rahul",    "Sharma",   "rahul.sharma@company.com",   "9876543210", "Engineering",  "Senior Developer",      85000.0,  "2023-01-15", "EMP001"),
                createEmp("Priya",    "Singh",    "priya.singh@company.com",    "9876543211", "Engineering",  "Frontend Developer",    72000.0,  "2023-03-10", "EMP002"),
                createEmp("Amit",     "Kumar",    "amit.kumar@company.com",     "9876543212", "HR",           "HR Executive",          65000.0,  "2022-06-01", "EMP003"),
                createEmp("Sneha",    "Patel",    "sneha.patel@company.com",    "9876543213", "Finance",      "Finance Analyst",       70000.0,  "2022-11-20", "EMP004"),
                createEmp("Vikram",   "Mehta",    "vikram.mehta@company.com",   "9876543214", "Marketing",    "Marketing Manager",     90000.0,  "2021-08-05", "EMP005"),
                createEmp("Ananya",   "Gupta",    "ananya.gupta@company.com",   "9876543215", "Engineering",  "Backend Developer",     78000.0,  "2023-07-12", "EMP006"),
                createEmp("Rohan",    "Verma",    "rohan.verma@company.com",    "9876543216", "Sales",        "Sales Executive",       60000.0,  "2024-01-08", "EMP007"),
                createEmp("Kavya",    "Nair",     "kavya.nair@company.com",     "9876543217", "Design",       "UI/UX Designer",        75000.0,  "2023-05-22", "EMP008"),
                createEmp("Arjun",    "Reddy",    "arjun.reddy@company.com",    "9876543218", "Engineering",  "DevOps Engineer",       92000.0,  "2022-09-14", "EMP009"),
                createEmp("Deepika",  "Joshi",    "deepika.joshi@company.com",  "9876543219", "Finance",      "Senior Accountant",     68000.0,  "2021-12-01", "EMP010"),
                createEmp("Karan",    "Malhotra", "karan.malhotra@company.com", "9876543220", "Marketing",    "Digital Marketing",     62000.0,  "2024-02-14", "EMP011"),
                createEmp("Pooja",    "Iyer",     "pooja.iyer@company.com",     "9876543221", "HR",           "Talent Acquisition",    67000.0,  "2023-09-30", "EMP012"),
                createEmp("Suresh",   "Yadav",    "suresh.yadav@company.com",   "9876543222", "Operations",   "Operations Manager",    88000.0,  "2021-04-15", "EMP013"),
                createEmp("Meera",    "Pillai",   "meera.pillai@company.com",   "9876543223", "Design",       "Graphic Designer",      58000.0,  "2024-03-01", "EMP014"),
                createEmp("Nikhil",   "Saxena",   "nikhil.saxena@company.com",  "9876543224", "Engineering",  "QA Engineer",           71000.0,  "2023-11-15", "EMP015")
        );
        List<Employee> saved = empRepo.saveAll(employees);

        // ── User accounts for employees ────────────────────────
        for (Employee e : saved) {
            String username = e.getFirstName().toLowerCase() + "." + e.getLastName().toLowerCase();
            if (userRepo.findByUsername(username).isEmpty()) {
                User u = new User();
                u.setUsername(username);
                u.setPassword(encoder.encode("emp123"));
                u.setRole("EMPLOYEE");
                u.setEmployeeId(e.getId());
                userRepo.save(u);
            }
        }

        // ── Leaves ─────────────────────────────────────────────
        String[][] leaveData = {
                {"0", "SICK",   "2026-05-01", "2026-05-02", "Fever and cold",          "APPROVED"},
                {"1", "CASUAL", "2026-05-10", "2026-05-10", "Personal work",           "APPROVED"},
                {"2", "ANNUAL", "2026-06-15", "2026-06-20", "Family vacation",         "PENDING"},
                {"3", "SICK",   "2026-04-20", "2026-04-21", "Medical checkup",         "APPROVED"},
                {"4", "CASUAL", "2026-05-18", "2026-05-18", "Bank work",               "PENDING"},
                {"5", "ANNUAL", "2026-07-01", "2026-07-05", "Annual leave",            "PENDING"},
                {"6", "SICK",   "2026-04-10", "2026-04-12", "Viral infection",         "APPROVED"},
                {"7", "CASUAL", "2026-05-20", "2026-05-21", "Home renovation",         "REJECTED"},
                {"8", "ANNUAL", "2026-08-10", "2026-08-15", "Summer vacation",         "PENDING"},
                {"9", "SICK",   "2026-03-15", "2026-03-16", "Back pain",               "APPROVED"},
                {"10","CASUAL", "2026-05-25", "2026-05-25", "Personal errand",         "PENDING"},
                {"11","ANNUAL", "2026-09-01", "2026-09-05", "Festival holidays",       "PENDING"},
                {"12","SICK",   "2026-04-05", "2026-04-06", "Headache",                "APPROVED"},
                {"13","CASUAL", "2026-06-01", "2026-06-01", "Kid's school function",   "PENDING"},
                {"14","ANNUAL", "2026-10-15", "2026-10-20", "Diwali vacation",         "PENDING"},
        };
        for (String[] d : leaveData) {
            LeaveRequest l = new LeaveRequest();
            l.setEmployee(saved.get(Integer.parseInt(d[0])));
            l.setLeaveType(d[1]);
            l.setFromDate(LocalDate.parse(d[2]));
            l.setToDate(LocalDate.parse(d[3]));
            l.setReason(d[4]);
            l.setStatus(d[5]);
            l.setAppliedDate(LocalDate.parse(d[2]).minusDays(3));
            leaveRepo.save(l);
        }

        // ── Attendance ─────────────────────────────────────────
        String[] dates = {
                "2026-05-01","2026-05-02","2026-05-04","2026-05-05","2026-05-06",
                "2026-05-07","2026-05-08","2026-05-11","2026-05-12","2026-05-13",
                "2026-05-14","2026-05-15","2026-05-16",
        };
        String[][] checkTimes = {
                {"09:02","18:05"},{"09:15","18:10"},{"08:55","18:00"},{"09:30","18:30"},
                {"09:00","17:55"},{"09:10","18:15"},{"08:50","18:05"},{"09:20","18:00"},
                {"09:05","18:10"},{"09:00","18:00"},{"09:25","18:20"},{"08:58","17:50"},
                {"09:12","18:08"},
        };
        for (int i = 0; i < saved.size(); i++) {
            Employee e = saved.get(i);
            for (int j = 0; j < dates.length; j++) {
                Attendance a = new Attendance();
                a.setEmployee(e);
                a.setDate(LocalDate.parse(dates[j]));
                a.setCheckIn(LocalTime.parse(checkTimes[j % checkTimes.length][0]));
                a.setCheckOut(LocalTime.parse(checkTimes[j % checkTimes.length][1]));
                a.setStatus("PRESENT");
                attendanceRepo.save(a);
            }
        }

        // ── Payroll ────────────────────────────────────────────
        String[] months = {"2026-02","2026-03","2026-04","2026-05"};
        for (Employee e : saved) {
            double basic = e.getSalary();
            double hra   = basic * 0.40;
            double allow = basic * 0.10;
            double ded   = basic * 0.12;
            double net   = basic + hra + allow - ded;
            for (String month : months) {
                Payroll p = new Payroll();
                p.setEmployee(e);
                p.setBasicSalary(basic);
                p.setHra(hra);
                p.setAllowances(allow);
                p.setDeductions(ded);
                p.setNetSalary(net);
                p.setMonth(month);
                p.setGeneratedDate(LocalDate.parse(month + "-01").plusDays(28));
                p.setStatus(month.equals("2026-05") ? "GENERATED" : "PAID");
                payrollRepo.save(p);
            }
        }

        // ── Assets ─────────────────────────────────────────────
        Object[][] assetData = {
                {0,  "MacBook Pro 14",    "LAPTOP",    "AST-001", "Apple",   "MacBook Pro 14 M3",  "SN-AP-001", "GOOD",    "ASSIGNED"},
                {1,  "Dell XPS 15",       "LAPTOP",    "AST-002", "Dell",    "XPS 15 9530",        "SN-DL-002", "GOOD",    "ASSIGNED"},
                {2,  "iPhone 15 Pro",     "PHONE",     "AST-003", "Apple",   "iPhone 15 Pro",      "SN-AP-003", "GOOD",    "ASSIGNED"},
                {3,  "HP EliteBook",      "LAPTOP",    "AST-004", "HP",      "EliteBook 840 G9",   "SN-HP-004", "GOOD",    "ASSIGNED"},
                {4,  "Samsung Galaxy S24","PHONE",     "AST-005", "Samsung", "Galaxy S24 Ultra",   "SN-SM-005", "GOOD",    "ASSIGNED"},
                {5,  "Lenovo ThinkPad",   "LAPTOP",    "AST-006", "Lenovo",  "ThinkPad X1 Carbon", "SN-LN-006", "GOOD",    "ASSIGNED"},
                {6,  "OnePlus 12",        "PHONE",     "AST-007", "OnePlus", "OnePlus 12",         "SN-OP-007", "GOOD",    "ASSIGNED"},
                {7,  "iMac 24",           "LAPTOP",    "AST-008", "Apple",   "iMac 24 M3",         "SN-AP-008", "GOOD",    "ASSIGNED"},
                {8,  "MacBook Air M2",    "LAPTOP",    "AST-009", "Apple",   "MacBook Air 15 M2",  "SN-AP-009", "FAIR",    "ASSIGNED"},
                {9,  "Asus ZenBook",      "LAPTOP",    "AST-010", "Asus",    "ZenBook 14X",        "SN-AS-010", "GOOD",    "ASSIGNED"},
                {10, "Ergonomic Chair",   "FURNITURE", "AST-011", "Herman",  "Aeron Chair",        "SN-HM-011", "GOOD",    "ASSIGNED"},
                {11, "Standing Desk",     "FURNITURE", "AST-012", "Flexispot","E7 Pro",            "SN-FX-012", "GOOD",    "ASSIGNED"},
                {12, "Toyota Innova",     "VEHICLE",   "AST-013", "Toyota",  "Innova Crysta 2024", "SN-TY-013", "GOOD",    "ASSIGNED"},
                {13, "Wacom Tablet",      "OTHER",     "AST-014", "Wacom",   "Intuos Pro L",       "SN-WC-014", "GOOD",    "ASSIGNED"},
                {14, "Dell Monitor 27",   "OTHER",     "AST-015", "Dell",    "UltraSharp U2723DE", "SN-DL-015", "GOOD",    "ASSIGNED"},
        };
        for (Object[] d : assetData) {
            Asset a = new Asset();
            a.setEmployee(saved.get((int) d[0]));
            a.setAssetName(d[1].toString());
            a.setAssetType(d[2].toString());
            a.setAssetCode(d[3].toString());
            a.setBrand(d[4].toString());
            a.setModel(d[5].toString());
            a.setSerialNumber(d[6].toString());
            a.setCondition(d[7].toString());
            a.setStatus(d[8].toString());
            a.setAssignedDate(LocalDate.of(2024, 1, 1).plusDays((int)d[0] * 15));
            assetRepo.save(a);
        }

        // ── Medical Info ───────────────────────────────────────
        String[][] medData = {
                {"A+",  "Dust, Pollen",       "None",              "None",          "Sunita Sharma",   "9811234560", "Mother",  "Star Health",  "POL-SH-001", "Dr. Rajesh Gupta",   "9811111111"},
                {"B+",  "Penicillin",         "Mild Asthma",       "Inhaler",       "Raj Singh",       "9811234561", "Father",  "HDFC Ergo",    "POL-HE-002", "Dr. Priya Mehta",    "9811111112"},
                {"O+",  "None",               "None",              "None",          "Sunita Kumar",    "9811234562", "Spouse",  "ICICI Lombard","POL-IL-003", "Dr. Amit Verma",     "9811111113"},
                {"AB+", "Seafood",            "Hypertension",      "Amlodipine",    "Ramesh Patel",    "9811234563", "Father",  "Bajaj Allianz","POL-BA-004", "Dr. Sneha Joshi",    "9811111114"},
                {"A-",  "None",               "Diabetes Type 2",   "Metformin",     "Geeta Mehta",     "9811234564", "Mother",  "New India",    "POL-NI-005", "Dr. Karan Malhotra", "9811111115"},
                {"B-",  "Latex",              "None",              "None",          "Arun Gupta",      "9811234565", "Spouse",  "Oriental",     "POL-OR-006", "Dr. Pooja Iyer",     "9811111116"},
                {"O-",  "None",               "None",              "None",          "Sunita Verma",    "9811234566", "Mother",  "United India", "POL-UI-007", "Dr. Suresh Yadav",   "9811111117"},
                {"A+",  "Nuts",               "None",              "None",          "Mohan Nair",      "9811234567", "Father",  "Star Health",  "POL-SH-008", "Dr. Meera Pillai",   "9811111118"},
                {"B+",  "None",               "None",              "None",          "Lakshmi Reddy",   "9811234568", "Spouse",  "HDFC Ergo",    "POL-HE-009", "Dr. Nikhil Saxena",  "9811111119"},
                {"O+",  "Sulfa drugs",        "Thyroid",           "Levothyroxine", "Vijay Joshi",     "9811234569", "Father",  "ICICI Lombard","POL-IL-010", "Dr. Rahul Sharma",   "9811111120"},
                {"A+",  "None",               "None",              "None",          "Rekha Malhotra",  "9811234570", "Mother",  "Bajaj Allianz","POL-BA-011", "Dr. Priya Singh",    "9811111121"},
                {"AB-", "Aspirin",            "Migraine",          "Sumatriptan",   "Sunil Iyer",      "9811234571", "Spouse",  "New India",    "POL-NI-012", "Dr. Amit Kumar",     "9811111122"},
                {"B+",  "None",               "None",              "None",          "Kavitha Yadav",   "9811234572", "Mother",  "Oriental",     "POL-OR-013", "Dr. Sneha Patel",    "9811111123"},
                {"O+",  "None",               "None",              "None",          "Deepak Pillai",   "9811234573", "Father",  "United India", "POL-UI-014", "Dr. Vikram Mehta",   "9811111124"},
                {"A+",  "Dust mites",         "None",              "Antihistamine", "Preethi Saxena",  "9811234574", "Spouse",  "Star Health",  "POL-SH-015", "Dr. Ananya Gupta",   "9811111125"},
        };
        for (int i = 0; i < medData.length; i++) {
            String[] d = medData[i];
            MedicalInfo m = new MedicalInfo();
            m.setEmployee(saved.get(i));
            m.setBloodGroup(d[0]);
            m.setAllergies(d[1]);
            m.setChronicConditions(d[2]);
            m.setMedications(d[3]);
            m.setEmergencyContactName(d[4]);
            m.setEmergencyContactPhone(d[5]);
            m.setEmergencyContactRelation(d[6]);
            m.setInsuranceProvider(d[7]);
            m.setInsurancePolicyNumber(d[8]);
            m.setDoctorName(d[9]);
            m.setDoctorPhone(d[10]);
            m.setNotes("Regular health checkup due in December 2026.");
            medRepo.save(m);
        }

        // ── Regularisation ─────────────────────────────────────
        Object[][] regData = {
                {0,  "2026-05-03", "09:45", "18:30", "Forgot to punch in due to client meeting", "PENDING"},
                {1,  "2026-05-09", "10:00", "19:00", "System was down, unable to punch",          "APPROVED"},
                {2,  "2026-04-28", "09:30", "18:00", "Biometric not working",                     "APPROVED"},
                {3,  "2026-05-12", "09:15", "17:45", "Forgot to punch out",                       "PENDING"},
                {4,  "2026-05-07", "10:30", "18:30", "Was on field visit",                        "REJECTED"},
                {5,  "2026-04-30", "09:00", "18:00", "Remote work day, forgot to punch",          "APPROVED"},
                {6,  "2026-05-14", "09:20", "18:10", "Device malfunction",                        "PENDING"},
                {7,  "2026-05-05", "09:10", "17:50", "Late punch due to power cut",               "APPROVED"},
        };
        for (Object[] d : regData) {
            AttendanceRegularisation r = new AttendanceRegularisation();
            r.setEmployee(saved.get((int) d[0]));
            r.setDate(LocalDate.parse(d[1].toString()));
            r.setRequestedCheckIn(LocalTime.parse(d[2].toString()));
            r.setRequestedCheckOut(LocalTime.parse(d[3].toString()));
            r.setReason(d[4].toString());
            r.setStatus(d[5].toString());
            r.setAppliedDate(LocalDate.parse(d[1].toString()).plusDays(1));
            regRepo.save(r);
        }

        System.out.println("✅ Sample data seeded successfully — 15 employees, leaves, attendance, payroll, assets, medical info, regularisation");
    }

    private Employee createEmp(String first, String last, String email, String phone,
                               String dept, String designation, Double salary,
                               String joiningDate, String code) {
        Employee e = new Employee();
        e.setFirstName(first);
        e.setLastName(last);
        e.setEmail(email);
        e.setPhone(phone);
        e.setDepartment(dept);
        e.setDesignation(designation);
        e.setSalary(salary);
        e.setJoiningDate(LocalDate.parse(joiningDate));
        e.setEmployeeCode(code);
        e.setStatus("ACTIVE");
        return e;
    }
}