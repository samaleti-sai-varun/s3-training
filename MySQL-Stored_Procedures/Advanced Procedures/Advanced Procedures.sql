-- 1.Create a procedure to find the second-highest salary.
DELIMITER //
CREATE PROCEDURE get_second_highest_salary()
BEGIN
select salary from (select salary, dense_rank() over (order by salary desc) as rnk from employee)e where rnk=2;
END//
DELIMITER //

-- Execute Procedure
call get_second_highest_salary();

-- 2.Create a procedure to find the third-highest salary.
DELIMITER //
CREATE PROCEDURE get_third_highest_salary()
BEGIN
select salary from (select salary, dense_rank() over (order by salary desc) as rnk from employee)e where rnk=3;
END//
DELIMITER //

-- Execute Procedure
call get_third_highest_salary();

-- 3.Create a procedure to display the highest-paid employee.
DELIMITER //
CREATE PROCEDURE get_highest_paid_employee()
BEGIN
select * from employee where salary = (select max(salary) from employee);
END//
DELIMITER //

-- Execute Procedure
call get_highest_paid_employee();

-- 4.Create a procedure to display the lowest-paid employee.
DELIMITER //
CREATE PROCEDURE get_lowest_paid_employee()
BEGIN
select * from employee where salary = (select min(salary) from employee);
END//
DELIMITER //

-- Execute Procedure
call get_lowest_paid_employee();

-- 5.Create a procedure to display employees earning more than the average salary.
DELIMITER //
CREATE PROCEDURE get_emp_sal_morethan_avg()
BEGIN
select * from employee where salary > (select avg(salary) from employee);
END//
DELIMITER //

-- Execute Procedure
call get_emp_sal_morethan_avg();

-- 6.Create a procedure to display department-wise employee count.
DELIMITER //
CREATE PROCEDURE get_dept_wise_emp()
BEGIN
select department,count(*) as emp_count from employee group by department;
END//
DELIMITER //

-- Execute Procedure
call get_dept_wise_emp();

-- 7. Create a procedure to display department-wise maximum salary.
DELIMITER //
CREATE PROCEDURE get_dept_wise_max_sal()
BEGIN
select department,max(salary) as max_salary from employee group by department;
END//
DELIMITER //

-- Execute Procedure
call get_dept_wise_max_sal();

-- 8.Create a procedure to display company-wise average salary.
DELIMITER //
CREATE PROCEDURE get_comp_wise_avg_sal()
BEGIN
select companyname,avg(salary) as avg_salary from employee group by companyname;
END//
DELIMITER //

-- Execute Procedure
call get_comp_wise_avg_sal();

-- 9.Create a procedure to display the top 5 highest-paid employees.
DELIMITER //
CREATE PROCEDURE get_top_five_emp()
BEGIN
select * from employee order by salary desc limit 5;
END//
DELIMITER //

-- Execute Procedure
call get_top_five_emp();