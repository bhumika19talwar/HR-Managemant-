package com.hrms.app;

import com.hrms.app.model.Holiday;
import com.hrms.app.model.User;
import com.hrms.app.repository.HolidayRepository;
import com.hrms.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {
    @Autowired private UserRepository userRepo;
    @Autowired private PasswordEncoder encoder;
    @Autowired private HolidayRepository holidayRepo;

    @Override
    public void run(String... args) {
        // Seed users
        if (userRepo.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepo.save(admin);
        }
        if (userRepo.findByUsername("hr").isEmpty()) {
            User hr = new User();
            hr.setUsername("hr");
            hr.setPassword(encoder.encode("hr123"));
            hr.setRole("HR_MANAGER");
            userRepo.save(hr);
        }

        // Seed holidays for 2026
        if (holidayRepo.count() == 0) {
            List<Holiday> holidays = List.of(
                    createHoliday("New Year's Day",        "2026-01-01", "NATIONAL",  "New Year Celebration"),
                    createHoliday("Republic Day",          "2026-01-26", "NATIONAL",  "Republic Day of India"),
                    createHoliday("Holi",                  "2026-03-03", "NATIONAL",  "Festival of Colors"),
                    createHoliday("Good Friday",           "2026-04-03", "NATIONAL",  "Good Friday"),
                    createHoliday("Ram Navami",            "2026-03-28", "REGIONAL",  "Ram Navami"),
                    createHoliday("Eid ul-Fitr",           "2026-03-31", "NATIONAL",  "End of Ramadan"),
                    createHoliday("Maharashtra Day",       "2026-05-01", "REGIONAL",  "Maharashtra Foundation Day"),
                    createHoliday("Independence Day",      "2026-08-15", "NATIONAL",  "Independence Day of India"),
                    createHoliday("Janmashtami",           "2026-08-23", "NATIONAL",  "Birth of Lord Krishna"),
                    createHoliday("Gandhi Jayanti",        "2026-10-02", "NATIONAL",  "Mahatma Gandhi Birthday"),
                    createHoliday("Dussehra",              "2026-10-22", "NATIONAL",  "Victory of Good over Evil"),
                    createHoliday("Diwali",                "2026-11-08", "NATIONAL",  "Festival of Lights"),
                    createHoliday("Diwali Holiday",        "2026-11-09", "NATIONAL",  "Diwali Holiday"),
                    createHoliday("Guru Nanak Jayanti",    "2026-11-23", "NATIONAL",  "Guru Nanak Birthday"),
                    createHoliday("Christmas",             "2026-12-25", "NATIONAL",  "Christmas Day")
            );
            holidayRepo.saveAll(holidays);
        }
    }

    private Holiday createHoliday(String name, String date, String type, String desc) {
        Holiday h = new Holiday();
        h.setName(name);
        h.setDate(LocalDate.parse(date));
        h.setType(type);
        h.setDescription(desc);
        return h;
    }
}