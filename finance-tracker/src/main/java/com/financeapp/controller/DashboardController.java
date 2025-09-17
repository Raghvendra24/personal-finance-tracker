package com.financeapp.controller;

import com.financeapp.entity.Transaction;
import com.financeapp.entity.User;
import com.financeapp.service.BudgetService;
import com.financeapp.service.TransactionService;
import com.financeapp.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final TransactionService transactionService;
    private final BudgetService budgetService;
    private final UserService userService;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        List<Transaction> transactions = transactionService.getUserTransactions(user);

        double income = transactions.stream()
                .filter(t -> t.getAmount() > 0).mapToDouble(Transaction::getAmount).sum();

        double expenses = transactions.stream()
                .filter(t -> t.getAmount() < 0).mapToDouble(Transaction::getAmount).sum() * -1;

        double savings = income - expenses;

        Map<String, Object> response = new HashMap<>();
        response.put("income", income);
        response.put("expenses", expenses);
        response.put("savings", savings);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/expenses-breakdown")
    public ResponseEntity<Map<String, Double>> getExpenseBreakdown(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        List<Transaction> transactions = transactionService.getUserTransactions(user);

        Map<String, Double> breakdown = transactions.stream()
                .filter(t -> t.getAmount() < 0)
                .collect(Collectors.groupingBy(
                        Transaction::getCategory,
                        Collectors.summingDouble(t -> Math.abs(t.getAmount()))
                ));

        return ResponseEntity.ok(breakdown);
    }

    @GetMapping("/monthly-expenses")
    public ResponseEntity<Map<String, Double>> getMonthlyExpenses(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        YearMonth currentMonth = YearMonth.now();
        LocalDate start = currentMonth.atDay(1);
        LocalDate end = currentMonth.atEndOfMonth();

        List<Transaction> transactions = transactionService.getTransactionsByDateRange(user, start, end);

        Map<String, Double> dailyExpenses = new TreeMap<>();
        for (Transaction t : transactions) {
            if (t.getAmount() < 0) {
                dailyExpenses.merge(t.getDate().toString(), Math.abs(t.getAmount()), Double::sum);
            }
        }

        return ResponseEntity.ok(dailyExpenses);
    }
}
