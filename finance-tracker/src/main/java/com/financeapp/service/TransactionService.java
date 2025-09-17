package com.financeapp.service;

import com.financeapp.entity.Transaction;
import com.financeapp.entity.User;
import com.financeapp.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {
    private final TransactionRepository transactionRepository;

    public Transaction addTransaction(User user, String category, Double amount, LocalDate date) {
        Transaction transaction = Transaction.builder()
                .user(user)
                .category(category)
                .amount(amount)
                .date(date)
                .build();
        return transactionRepository.save(transaction);
    }

    public List<Transaction> getUserTransactions(User user) {
        return transactionRepository.findByUser(user);
    }

    public List<Transaction> getTransactionsByDateRange(User user, LocalDate start, LocalDate end) {
        return transactionRepository.findByUserAndDateBetween(user, start, end);
    }
}
