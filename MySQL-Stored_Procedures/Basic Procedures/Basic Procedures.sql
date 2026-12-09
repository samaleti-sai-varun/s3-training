-- 1.To display all employee records.
DELIMITER //
CREATE PROCEDURE display_all()
BEGIN
    SELECT * FROM employee;
END //
DELIMITER ;
-- Execute procedure
call display_all();


-- 2.Create a procedure to display only employee names.
DELIMITER //
CREATE PROCEDURE display_name()
BEGIN
select name from employee;
END//
DELIMITER ;

-- Execute Procedure
call display_name();

-- 3.Create a procedure to display employee names and salaries.
DELIMITER //
CREATE PROCEDURE display_name_salary()
BEGIN
select name,salary from employee;
END//
DELIMITER //

-- Execute Procedure
call display_name_salary();


-- 4.Create a procedure to display employees whose salary is greater than 50,000.
DELIMITER //
CREATE PROCEDURE display_salary_more_than_50k()
BEGIN
select * from employee where salary > 50000 ;
END //
DELIMITER //

-- Execute Procedure
call display_salary_more_than_50k();

-- 5.Create a procedure to display employees working in the IT department.
DELIMITER //
CREATE PROCEDURE display_dept_IT()
BEGIN
select * from employee where department='IT';
END //
DELIMITER //

-- Execute Procedure
call display_dept_IT();

-- 6.Create a procedure to display employees working in TCS.
DELIMITER //
CREATE PROCEDURE display_emp_TCS()
BEGIN
select * from employee where companyname = 'TCS';
END//
DELIMITER //

-- Execute Procedure
call display_emp_TCS();

-- 7.Create a procedure to display employees whose designation is Java Developer.
DELIMITER //
CREATE PROCEDURE display_Java_dev()
BEGIN
select * from employee where designation = 'Java Developer';
END//
DELIMITER //

-- Execute Procedure
call display_Java_Dev();

-- 8.Create a procedure to display employees whose salary is between 40,000 and 60,000.
DELIMITER //
CREATE PROCEDURE display_sal_40k_to_60k()
BEGIN
select * from employee where salary between 40000 and 60000;
END//
DELIMITER //

-- Execute Procedure
call display_sal_40k_to_60k();