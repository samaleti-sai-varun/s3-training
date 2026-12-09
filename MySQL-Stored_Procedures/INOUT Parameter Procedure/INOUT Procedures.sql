-- 1.Create a procedure to increase an employee's salary by a given percentage.
DELIMITER //
CREATE PROCEDURE increase_salary_by_percent(inout per_or_new_sal decimal(10,2),in emp_id int)
BEGIN
update employee set salary = salary + (salary * per_or_new_sal/100) where id=emp_id;
select salary into per_or_new_sal from employee where id=emp_id;
END//
DELIMITER //

-- Execute Procedure
set @p=10;
call increase_salary_by_percent(@p,3);
select @p as 'updated salary';

-- 2.Create a procedure to add a bonus amount to an employee's salary.
DELIMITER //
CREATE PROCEDURE add_bonus(in emp_id int, inout bonus_amount decimal(10,2))
BEGIN
    select salary + bonus_amount into bonus_amount from employee where id = emp_id;
END //
DELIMITER ;

-- Execute Procedure
set @bonus = 10000;
call add_bonus(1, @bonus);
select @bonus as total_payout_with_bonus;

-- 3.Create a procedure to calculate salary after deducting a given amount.
DELIMITER //
CREATE PROCEDURE deduct_amount(in emp_id int, inout amount decimal(10,2))
BEGIN
select salary - amount into amount from employee where id=emp_id;
END//
DELIMITER //

-- Execute Procedure
set @amt=10000;
call deduct_amount(2,@amt);
select @amt as 'Deducted Amount';

-- 4.Create a procedure to calculate salary after applying a percentage increment.
DELIMITER //
CREATE PROCEDURE increase_salary_percent(inout per_or_new_sal decimal(10,2),in emp_id int)
BEGIN
update employee set salary = salary + (salary * per_or_new_sal/100) where id=emp_id;
select salary into per_or_new_sal from employee where id=emp_id;
END//
DELIMITER //

-- Execute Procedure
set @per=20;
call increase_salary_by_percent(@per,18);
select @per as 'updated salary';