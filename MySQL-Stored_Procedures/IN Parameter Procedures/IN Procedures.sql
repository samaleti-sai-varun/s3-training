-- 1.Create a procedure to display employee details based on employee ID.
DELIMITER //
CREATE PROCEDURE display_emp_by_id(in emp_id int)
BEGIN
select * from employee where id = emp_id;
END//
DELIMITER //
 
 -- Execute Procedure 
 call display_emp_by_id(15);
 
 
 -- 2. Create a procedure to display employees based on department name.
DELIMITER //
CREATE PROCEDURE display_emp_by_dept(in dept_name varchar(40))
BEGIN 
select * from employee where department = dept_name;
END//
DELIMITER //

-- Execute Procedure 
call display_emp_by_dept('IT');

-- 3.Create a procedure to display employees based on company name.
DELIMITER //
CREATE PROCEDURE display_emp_by_comp_name(in comp_name varchar(40))
BEGIN
select * from employee where companyname = comp_name;
END //
DELIMITER //

-- Execute Procedure
call display_emp_by_comp_name('TCS');

-- 4.Create a procedure to display employees based on designation.
DELIMITER //
CREATE PROCEDURE display_emp_by_desig(in desig varchar(40))
BEGIN
select * from employee where designation = desig;
END //
DELIMITER //

-- Execute Procedure
call display_emp_by_desig('java developer');

-- 5.Create a procedure to display employees earning more than a given salary.
DELIMITER //
CREATE PROCEDURE display_earn_more(in sal float)
BEGIN
select * from employee where salary > sal;
END//
DELIMITER //

-- Execute Procedure 
call display_earn_more(30000);

-- 6. Create a procedure to display employees whose salary is between two given amounts.
DELIMITER //
CREATE PROCEDURE display_emp_bet_salary(in f_sal float, in s_sal float)
BEGIN
select * from employee where salary between f_sal and s_sal;
END//
DELIMITER //

-- Execute Procedure 
call display_emp_bet_salary(20000,70000);

-- 7.Create a procedure to display employees based on employee name.
DELIMITER //
CREATE PROCEDURE display_by_emp_name(in emp_name varchar(40))
BEGIN
select * from employee where name = emp_name;
END//
DELIMITER //

-- Execute Procedure
call display_by_emp_name('rahul');