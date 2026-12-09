-- 1.Create a procedure to get the total number of employees.
DELIMITER //
CREATE PROCEDURE display_count(out count int)
BEGIN
select count(*) into count from employee;
END//
DELIMITER //

-- Execute Procedure 
call display_count(@c);
select @c;

-- 2.Create a procedure to get the maximum salary.
DELIMITER //
CREATE PROCEDURE display_max_salary(out sal float)
BEGIN
select max(salary) into sal from employee;
END//
DELIMITER //

-- Execute Procedure
call display_max_salary(@max_sal);
select @max_sal;

-- 3.Create a procedure to get the minimum salary.
DELIMITER //
CREATE PROCEDURE display_min_salary(out min_sal float)
BEGIN
select min(salary) into min_sal from employee;
END//
DELIMITER //

-- Execute Procedure
call display_min_salary(@min_salary);
select @min_salary;

-- 4.Create a procedure to calculate the average salary.
DELIMITER //
CREATE PROCEDURE display_avg_salary(out avg_sal float)
BEGIN
select avg(salary) into avg_sal from employee;
END//
DELIMITER //

-- Execute Procedure
call display_min_salary(@avg_sal);
select @avg_sal;


-- 5.Create a procedure to get the total salary of all employees.
DELIMITER //
CREATE PROCEDURE display_sum_of_salary(out total float)
BEGIN
select sum(salary) into total from employee;
END//
DELIMITER //

-- Execute Procedure
call display_sum_of_salary(@total);
select @total;

-- 6.Create a procedure to get the employee count of a particular department.
DELIMITER //
CREATE PROCEDURE display_count_by_dept(in dept varchar(40),out count int)
BEGIN
select count(*) into count from employee where department = dept;
END//
DELIMITER //

-- Execute Procedure
call display_count_by_dept('IT',@c);
select @c;

-- 7.Create a procedure to get the employee count of a particular company.
DELIMITER //
CREATE PROCEDURE display_count_by_companyname(in comp varchar(40),out count int)
BEGIN
select count(*) into count from employee where companyname = comp;
END//
DELIMITER //

-- Execute Procedure
call display_count_by_companyname('TCS',@c);
select @c;