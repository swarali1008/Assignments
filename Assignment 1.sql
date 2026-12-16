CREATE DATABASE IF NOT EXISTS mern_web_db;

USE mern_web_db;

CREATE TABLE department(
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL,
    location VARCHAR(50) NOT NULL
);

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES department(department_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO department VALUES (1,'IT','Pune');
INSERT INTO department VALUES (2,'HR','Mumbai');
INSERT INTO department VALUES (3,'Finance','Nashik');
INSERT INTO department VALUES (4,'Marketing','Nagpur');
INSERT INTO department VALUES (5,'Sales','Kolhapur');

INSERT INTO users(first_name, last_name, email, phone, city, role, department_id)
VALUES ('Rahul','Patil','rahul@example.com','9000000001','Pune','ADMIN',1);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Priya','Sharma','priya@example.com','9000000002','Mumbai','STAFF',2);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Amit','Deshmukh','amit@example.com','9000000003','Pune','STAFF',1);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Sneha','Joshi','sneha@example.com','9000000004','Nashik','STAFF',3);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Rohan','Shinde','rohan@example.com','9000000005','Mumbai','ADMIN',2);
INSERT INTO users(first_name, last_name, email, phone, city, role, department_id)
VALUES ('Neha','Pawar','neha@example.com','9000000006','Pune','STAFF',1);
INSERT INTO users(first_name, last_name, email, phone, city, role, department_id)
VALUES ('Akash','Kadam','akash@example.com','9000000007','Nagpur','STAFF',4);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Pooja','Jadhav','pooja@example.com','9000000008','Kolhapur','STAFF',5);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Aditya','More','aditya@example.com','9000000009','Pune','STAFF',1);
INSERT INTO users(first_name, last_name, email, phone, city, role,department_id)
VALUES ('Sakshi','Kulkarni','sakshi@example.com','9000000010','Mumbai','ADMIN',2);

-- Q3
SELECT * FROM department;

SELECT * FROM users;

-- Q4
SELECT first_name,last_name,email,phone FROM users;

-- Q5
SELECT * FROM users
WHERE city='Pune';

-- Q6
SELECT * FROM users WHERE city = 'Pune' AND role = 'STAFF' AND is_active = TRUE;

-- Q7
SELECT * FROM users WHERE city IN ('Mumbai','Nashik');

-- Q8
SELECT * FROM users
ORDER BY first_name ASC;

-- Q9
SELECT * FROM users
ORDER BY id DESC
LIMIT 5;

-- Q10
SELECT u.first_name,u.last_name,d.department_name FROM users u JOIN department d ON u.department_id=d.department_id;

-- Q11
SELECT u.first_name,u.last_name,u.email,d.department_id FROM users u JOIN department d ON u.department_id=d.department_id
WHERE department_name='IT';

-- Q12
SELECT u.first_name,u.last_name,d.location FROM users u JOIN department d ON u.department_id=d.department_id
WHERE d.location='Mumbai';

-- Q13
SELECT u.first_name,u.last_name,d.department_name FROM users u JOIN department d ON  u.department_id=d.department_id
WHERE role='ADMIN';

-- Q14
SELECT u.first_name,u.last_name,u.city,d.department_name FROM users u JOIN department d ON u.department_id=d.department_id
WHERE u.city='Pune';

-- Q15
SELECT * FROM users u JOIN department d ON u.department_id=d.department_id
ORDER BY department_name ASC;
