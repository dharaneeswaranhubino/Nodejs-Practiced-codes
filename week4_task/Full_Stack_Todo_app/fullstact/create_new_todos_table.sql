create table new_todos(
	id int auto_increment primary key,
    tasks text,
    createdAt timestamp default current_timestamp,
    updatedAt timestamp default current_timestamp ON UPDATE CURRENT_TIMESTAMP,
    completedAt timestamp default current_timestamp on update current_timestamp,
    taskStatus varchar(20)
);
select * from new_todos;
alter table new_todos change status taskStatus varchar(20);

alter table new_todos change createdAt createdAt timestamp default current_timestamp;

alter table new_todos change updatedAt updatedAt timestamp default current_Timestamp ON UPDATE CURRENT_TIMESTAMP;

alter table new_todos add column completedAt timestamp default current_timestamp on update current_timestamp;

alter table new_todos modify taskStatus varchar(20) after completedAt;

alter table new_todos add column statusCode int;

insert into new_todos(tasks,taskStatus) value("completed task","completed");