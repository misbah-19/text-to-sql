CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR,
    email VARCHAR UNIQUE,
    country VARCHAR
);

CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR,
    category VARCHAR,
    price FLOAT,
    stock INTEGER
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    total_amount FLOAT,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR,
    FOREIGN KEY(customer_id) REFERENCES customers(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR,
    department VARCHAR,
    salary FLOAT,
    hire_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Delete existing data if any
DELETE FROM orders;
DELETE FROM employees;
DELETE FROM products;
DELETE FROM customers;

-- 25 customers
INSERT INTO customers (name, email, country) VALUES
('James Smith', 'james.smith@example.com', 'USA'),
('Mary Johnson', 'mary.j@example.com', 'UK'),
('Robert Williams', 'rob.williams@example.com', 'Canada'),
('Patricia Brown', 'pat.brown@example.com', 'Germany'),
('John Jones', 'jjones@example.com', 'France'),
('Jennifer Garcia', 'j.garcia@example.com', 'India'),
('Michael Miller', 'mike.miller@example.com', 'Australia'),
('Linda Davis', 'ldavis@example.com', 'Singapore'),
('William Rodriguez', 'wrodriguez@example.com', 'Japan'),
('Elizabeth Martinez', 'emartinez@example.com', 'Brazil'),
('David Hernandez', 'davidh@example.com', 'USA'),
('Barbara Lopez', 'b.lopez@example.com', 'UK'),
('Richard Gonzalez', 'rgonzalez@example.com', 'Canada'),
('Susan Wilson', 'swilson@example.com', 'Germany'),
('Joseph Anderson', 'janderson@example.com', 'France'),
('Jessica Thomas', 'jthomas@example.com', 'India'),
('Thomas Taylor', 'ttaylor@example.com', 'Australia'),
('Sarah Moore', 'smoore@example.com', 'Singapore'),
('Charles Jackson', 'cjackson@example.com', 'Japan'),
('Karen Martin', 'kmartin@example.com', 'Brazil'),
('Christopher Lee', 'clee@example.com', 'USA'),
('Nancy Perez', 'nperez@example.com', 'UK'),
('Daniel Thompson', 'dthompson@example.com', 'Canada'),
('Lisa White', 'lwhite@example.com', 'Germany'),
('Matthew Harris', 'mharris@example.com', 'France');

-- 20 products
INSERT INTO products (name, category, price, stock) VALUES
('MacBook Pro M3', 'Electronics', 1999.99, 45),
('Dell XPS 15', 'Electronics', 1499.99, 30),
('Sony WH-1000XM5', 'Electronics', 348.00, 100),
('Ergonomic Office Chair', 'Furniture', 299.50, 60),
('Standing Desk Matrix', 'Furniture', 450.00, 25),
('Moleskine Classic Notebook', 'Stationery', 19.99, 200),
('Parker IM Fountain Pen', 'Stationery', 45.00, 50),
('Logitech MX Master 3S', 'Accessories', 99.99, 150),
('USB-C 10 in 1 Hub', 'Accessories', 55.00, 300),
('Mechanical Keyboard Keychron', 'Accessories', 110.00, 80),
('Unisex Cotton T-Shirt', 'Clothing', 15.00, 500),
('Premium Denim Jeans', 'Clothing', 85.00, 120),
('Winter Puffer Jacket', 'Clothing', 150.00, 40),
('Running Sneakers Pro', 'Clothing', 120.00, 75),
('AirPods Pro Gen 2', 'Electronics', 249.00, 110),
('Samsung 32" 4K Monitor', 'Electronics', 399.99, 45),
('Bookshelf 5-Tier', 'Furniture', 120.00, 35),
('Pilot G2 Pens 12-Pack', 'Stationery', 12.50, 400),
('Leather Messenger Bag', 'Accessories', 180.00, 65),
('Cashmere Scarf', 'Clothing', 95.00, 90);

-- 20 employees
INSERT INTO employees (name, department, salary, hire_date) VALUES
('Alan Turing', 'Engineering', 145000, '2019-02-15 09:00:00'),
('Grace Hopper', 'Engineering', 150000, '2019-06-22 09:00:00'),
('Margaret Hamilton', 'Engineering', 135000, '2020-03-10 09:00:00'),
('Katherine Johnson', 'Data Science', 130000, '2021-08-05 09:00:00'),
('Ada Lovelace', 'Engineering', 140000, '2020-01-11 09:00:00'),
('Tim Berners-Lee', 'Engineering', 125000, '2022-11-20 09:00:00'),
('Steve Jobs', 'Marketing', 135000, '2019-10-01 09:00:00'),
('Philip Kotler', 'Marketing', 115000, '2021-04-18 09:00:00'),
('Dale Carnegie', 'Sales', 95000, '2022-02-01 09:00:00'),
('Mary Kay Ash', 'Sales', 105000, '2020-07-29 09:00:00'),
('Erica Greene', 'HR', 85000, '2023-01-15 09:00:00'),
('Laszlo Bock', 'HR', 110000, '2019-05-11 09:00:00'),
('Sheryl Sandberg', 'Management', 150000, '2019-08-08 09:00:00'),
('Indra Nooyi', 'Management', 145000, '2020-09-02 09:00:00'),
('Warren Buffett', 'Finance', 140000, '2019-01-10 09:00:00'),
('Janet Yellen', 'Finance', 125000, '2021-12-01 09:00:00'),
('Guido van Rossum', 'Engineering', 130000, '2023-05-20 09:00:00'),
('Brendan Eich', 'Engineering', 128000, '2024-02-14 09:00:00'),
('Elon Musk', 'Marketing', 120000, '2024-08-01 09:00:00'),
('Sam Altman', 'Management', 140000, '2025-01-05 09:00:00');

-- 40 orders
INSERT INTO orders (customer_id, product_id, quantity, total_amount, order_date, status) VALUES
(1, 1, 1, 1999.99, '2025-10-05 10:30:00', 'delivered'),
(2, 3, 2, 696.00, '2025-10-12 14:15:00', 'delivered'),
(3, 8, 1, 99.99, '2025-10-18 09:45:00', 'completed'),
(4, 11, 3, 45.00, '2025-10-25 11:20:00', 'delivered'),
(5, 5, 2, 900.00, '2025-11-01 16:00:00', 'completed'),
(6, 15, 1, 249.00, '2025-11-08 13:10:00', 'shipped'),
(7, 20, 2, 190.00, '2025-11-15 10:05:00', 'delivered'),
(8, 2, 1, 1499.99, '2025-11-20 18:30:00', 'cancelled'),
(9, 6, 5, 99.95, '2025-11-28 09:12:00', 'completed'),
(10, 14, 1, 120.00, '2025-12-05 15:45:00', 'delivered'),
(11, 9, 2, 110.00, '2025-12-10 11:15:00', 'shipped'),
(12, 12, 1, 85.00, '2025-12-18 14:50:00', 'delivered'),
(13, 17, 3, 360.00, '2025-12-24 10:25:00', 'completed'),
(14, 19, 1, 180.00, '2025-12-30 08:40:00', 'processing'),
(15, 4, 1, 299.50, '2026-01-05 16:20:00', 'delivered'),
(16, 7, 4, 180.00, '2026-01-12 12:35:00', 'completed'),
(17, 10, 1, 110.00, '2026-01-18 19:10:00', 'shipped'),
(18, 13, 2, 300.00, '2026-01-25 14:05:00', 'cancelled'),
(19, 16, 1, 399.99, '2026-02-02 09:55:00', 'delivered'),
(20, 18, 5, 62.50, '2026-02-08 11:40:00', 'completed'),
(21, 1, 1, 1999.99, '2026-02-15 15:15:00', 'processing'),
(22, 5, 1, 450.00, '2026-02-22 10:50:00', 'delivered'),
(23, 8, 2, 199.98, '2026-02-28 16:30:00', 'shipped'),
(24, 15, 3, 747.00, '2026-03-05 08:20:00', 'completed'),
(25, 3, 1, 348.00, '2026-03-10 13:45:00', 'delivered'),
(1, 12, 2, 170.00, '2026-03-15 17:00:00', 'pending'),
(2, 6, 4, 79.96, '2026-03-20 09:25:00', 'processing'),
(3, 19, 1, 180.00, '2026-03-25 14:10:00', 'shipped'),
(4, 9, 3, 165.00, '2026-03-28 11:55:00', 'completed'),
(5, 14, 1, 120.00, '2026-04-01 10:30:00', 'delivered'),
(6, 2, 1, 1499.99, '2026-04-03 15:20:00', 'pending'),
(7, 10, 2, 220.00, '2026-04-04 08:45:00', 'processing'),
(8, 17, 1, 120.00, '2026-04-05 16:15:00', 'shipped'),
(9, 4, 1, 299.50, '2026-04-06 12:40:00', 'pending'),
(10, 11, 5, 75.00, '2026-04-07 09:50:00', 'processing'),
(11, 7, 2, 90.00, '2026-04-08 14:05:00', 'pending'),
(12, 16, 1, 399.99, '2026-04-09 10:15:00', 'pending'),
(13, 20, 3, 285.00, '2026-04-09 16:30:00', 'processing'),
(14, 18, 2, 25.00, '2026-04-10 08:20:00', 'pending'),
(15, 13, 1, 150.00, '2026-04-10 11:45:00', 'pending');
