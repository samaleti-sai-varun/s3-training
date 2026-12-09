# MySQL Stored Procedure Practice Problems

## Overview

This repository contains solutions for 35 MySQL Stored Procedure practice problems using an Employee Management Database.

The objective of this project is to practice:

- Basic Stored Procedures
- IN Parameters
- OUT Parameters
- INOUT Parameters
- Aggregate Functions
- Group By Operations
- Salary-Based Queries
- Ranking Functions
- Advanced SQL Queries

---

## Technologies Used

- MySQL
- MySQL Workbench
- SQL
- Stored Procedures

---

## Database Schema

### Create Database

```sql
CREATE DATABASE employee_db;
USE employee_db;
```

### Create Employee Table

```sql
CREATE TABLE employee (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    designation VARCHAR(100),
    salary DECIMAL(10,2),
    companyname VARCHAR(100),
    departmentname VARCHAR(100)
);
```

---

## Practice Levels

### Level 1: Basic Stored Procedures

1. Display all employee records
2. Display employee names
3. Display employee names and salaries
4. Display employees whose salary is greater than 50,000
5. Display employees working in the IT department
6. Display employees working in TCS
7. Display employees whose designation is Java Developer
8. Display employees whose salary is between 40,000 and 60,000

### Level 2: Stored Procedures with IN Parameters

9. Display employee details based on employee ID
10. Display employees based on department name
11. Display employees based on company name
12. Display employees based on designation
13. Display employees earning more than a given salary
14. Display employees whose salary is between two given amounts
15. Display employees based on employee name

### Level 3: Stored Procedures with OUT Parameters

16. Get the total number of employees
17. Get the maximum salary
18. Get the minimum salary
19. Calculate the average salary
20. Get the total salary of all employees
21. Get employee count of a particular department
22. Get employee count of a particular company

### Level 4: Stored Procedures with INOUT Parameters

23. Increase an employee's salary by a given percentage
24. Add a bonus amount to an employee's salary
25. Calculate salary after deducting a given amount
26. Calculate salary after applying a percentage increment

### Level 5: Advanced Stored Procedures

27. Find the second-highest salary
28. Find the third-highest salary
29. Display the highest-paid employee
30. Display the lowest-paid employee
31. Display employees earning more than the average salary
32. Display department-wise employee count
33. Display department-wise maximum salary
34. Display company-wise average salary
35. Display the top 5 highest-paid employees

---

## Project Structure

```text
MySQL-Stored-Procedures/
│
├── setup/
│   ├── create_database.sql
│   ├── create_table.sql
│   └── insert_data.sql
│
├── level1_basic/
├── level2_in_parameters/
├── level3_out_parameters/
├── level4_inout_parameters/
├── level5_advanced/
│
└── README.md
```

---

## Concepts Practiced

- CREATE PROCEDURE
- CALL Statement
- IN Parameters
- OUT Parameters
- INOUT Parameters
- Aggregate Functions
  - COUNT()
  - SUM()
  - AVG()
  - MIN()
  - MAX()
- GROUP BY
- ORDER BY
- LIMIT
- Subqueries
- DENSE_RANK()
- Salary Analysis Queries

---

## Learning Outcomes

Through this project, I gained hands-on experience with:

- Writing and executing MySQL Stored Procedures
- Database querying and reporting
- Parameter passing in procedures
- Aggregate and analytical SQL functions
- Solving real-world database problems using SQL

---

## Author

**Samaleti Sai Varun**

GitHub: https://github.com/samaleti-sai-varun