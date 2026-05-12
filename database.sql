CREATE DATABASE IF NOT EXISTS node_homework;

USE node_homework;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT NULL,
  image VARCHAR(500) NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, price, description, image) VALUES
('Laptop', 899.99, 'A fast laptop for study and work', 'laptop.jpg'),
('Keyboard', 29.99, 'Mechanical keyboard with USB connection', 'keyboard.jpg'),
('Mouse', 15.50, 'Wireless optical mouse', 'mouse.jpg'),
('Monitor', 199.00, '24 inch full HD monitor', 'monitor.jpg'),
('Headphones', 49.99, 'Comfortable headphones with microphone', 'headphones.jpg');
