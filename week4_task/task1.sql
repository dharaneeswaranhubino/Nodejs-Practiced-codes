create schema Dharanish_SuperMarket;

use Dharanish_SuperMarket;

create table customers(
	c_id int primary key auto_increment,
    c_name varchar(50),
    age int
);

insert into customers(c_name, age)
values("Dharani",100),
("Guna",1000);

select * from customers;

create table transactions(
	t_id int primary key auto_increment,
    amount decimal(6,2),
    customer_id int,
    foreign key(customer_id) references customers(c_id)
);

insert into transactions (amount, customer_id)
values(45.67,1),
(145.37,1),
(295.60,2),
(10.23,3);

select * from transactions;

select c_name,age, amount from customers,transactions where customers.c_id = transactions.t_id;