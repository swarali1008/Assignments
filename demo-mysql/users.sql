CREATE DATABASE IF NOT EXISTS demo_mysql;

USE demo_mysql;

DROP TABLE IF EXISTS users;


CREATE TABLE users (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, name VARCHAR(20), passwd VARCHAR(100), email VARCHAR(30) UNIQUE, mobile VARCHAR(12), birth DATE, address VARCHAR(100), role VARCHAR(20));

INSERT INTO users (name, passwd, email, mobile, birth, address, role)
VALUES ('Admin', 'admin@123', 'admin@gmail.com', '9876500001', '1985-01-15', 'Pune, Maharashtra, India', 'ROLE_ADMIN');
INSERT INTO users (name, passwd, email, mobile, birth, address, role)
VALUES
('Nilesh', 'nilesh@123', 'nilesh@gmail.com', '9876500002', '1998-05-20', 'Mumbai, Maharashtra, India', 'ROLE_CUSTOMER');
INSERT INTO users (name, passwd, email, mobile, birth, address, role)
VALUES
('Nitin', 'nitin@123', 'nitin@gmail.com', '9876500003', '1997-08-12', 'Nashik, Maharashtra, India', 'ROLE_CUSTOMER');
INSERT INTO users (name, passwd, email, mobile, birth, address, role)
VALUES
('Vishal', 'vishal@123', 'vishal@gmail.com', '9876500004', '1999-03-25', 'Nagpur, Maharashtra, India', 'ROLE_CUSTOMER');
INSERT INTO users (name, passwd, email, mobile, birth, address, role)
VALUES
('Yogesh', 'yogesh@123', 'yogesh@gmail.com', '9876500005', '1996-11-10', 'Kolhapur, Maharashtra, India', 'ROLE_CUSTOMER');