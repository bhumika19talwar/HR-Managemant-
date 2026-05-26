package com.hrms.app.repository;
import com.hrms.app.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByEmployeeId(Long employeeId);
    List<Expense> findByStatus(String status);
}