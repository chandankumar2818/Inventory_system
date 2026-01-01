CREATE DATABASE Inventory_system;
use Inventory_system;

CREATE TABLE product(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) UNIQUE,
 quantity INT,
 price DECIMAL (10,2)
);