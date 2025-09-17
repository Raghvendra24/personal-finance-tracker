package com.financeapp.controller;

import com.financeapp.entity.Budget;
import com.financeapp.entity.User;
import com.financeapp.service.BudgetService;
import com.financeapp.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
@RequiredArgsConstructor
public class BudgetController {

    private final BudgetService budgetService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Budget> setBudget(
            @RequestParam String category,
            @RequestParam Double limitAmount,
            Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        Budget budget = budgetService.setBudget(user, category, limitAmount);
        return ResponseEntity.ok(budget);
    }

    @GetMapping
    public ResponseEntity<List<Budget>> getBudgets(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(budgetService.getUserBudgets(user));
    }
}
