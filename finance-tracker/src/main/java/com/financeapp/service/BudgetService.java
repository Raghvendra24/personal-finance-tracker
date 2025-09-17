package com.financeapp.service;

import com.financeapp.entity.Budget;
import com.financeapp.entity.User;
import com.financeapp.repository.BudgetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BudgetService {
    private final BudgetRepository budgetRepository;

    public Budget setBudget(User user, String category, Double limitAmount) {
        Budget budget = Budget.builder()
                .user(user)
                .category(category)
                .limitAmount(limitAmount)
                .build();
        return budgetRepository.save(budget);
    }

    public List<Budget> getUserBudgets(User user) {
        return budgetRepository.findByUser(user);
    }
}
