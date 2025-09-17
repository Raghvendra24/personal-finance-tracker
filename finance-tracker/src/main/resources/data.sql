-- Insert demo users (password = "password")
INSERT INTO users (id, email, password, role) VALUES
(1, 'admin@finance.com', '$2a$10$7U5Wn7DqW2WwnVqItUg5Pe8ZlKjThtD4rMdbH0dWqNwZj1RclU7Za', 'ROLE_ADMIN'),
(2, 'user@finance.com', '$2a$10$7U5Wn7DqW2WwnVqItUg5Pe8ZlKjThtD4rMdbH0dWqNwZj1RclU7Za', 'ROLE_USER');

-- Insert categories
INSERT INTO categories (id, name) VALUES
(1, 'Groceries'),
(2, 'Rent'),
(3, 'Entertainment'),
(4, 'Utilities'),
(5, 'Other');

-- Insert transactions
INSERT INTO transactions (id, user_id, category_id, description, amount, date) VALUES
(1, 2, 1, 'Grocery shopping', 125.00, '2025-09-01'),
(2, 2, 2, 'Monthly rent', 1700.00, '2025-09-02'),
(3, 2, 3, 'Movie night', 40.00, '2025-09-05');

-- Insert budgets
INSERT INTO budgets (id, user_id, category_id, amount, month, year) VALUES
(1, 2, 1, 500.00, 9, 2025),
(2, 2, 2, 1800.00, 9, 2025),
(3, 2, 3, 200.00, 9, 2025);

-- Insert notifications
INSERT INTO notifications (id, user_id, type, message, created_at) VALUES
(1, 2, 'Overspending', 'You have exceeded your budget for Entertainment', NOW()),
(2, 2, 'Upcoming', 'Recurring transaction for Rent is due tomorrow', NOW());
