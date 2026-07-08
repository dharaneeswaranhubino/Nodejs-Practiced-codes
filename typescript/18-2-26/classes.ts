// "use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// // console.log("sudhakar");
// //# sourceMappingURL=classes.js.map

// class Employee{
//     empName = "Dharani"

//     print(){
//         console.log(this.empName);

//     }

// }

// const employee = new Employee();
// employee.empName="Guna";
// // console.log(employee.empName);
// employee.print();

// const employee2 = new Employee();
// employee2.empName = "Sudhakar";
// // employee.print();
// employee2.print();

//----------------------------------------------------------------------------------------
// //IF WE NOT MENTION THE "empName" VARIABLE(PROPERTIES) INSIDE THE CLASS THEN WHAT HAPPEND!?
// class Employee{
//     print(){
//         console.log(this.empName);
//     }
// }

// const employee = new Employee();
// employee.empName="Guna";
// // console.log(employee.empName);
// employee.print();

// const employee2 = new Employee();
// employee2.empName = "Sudhakar";
// // employee.print();
// employee2.print();

//----------------------------------------------------------------------------------------
//NOW WE CAN SEND THE AUGUMENT TO THE METHOD PARAMETER whith specialPrint function
//this below print function create a new property to the class(Employee) and then send to the specialPrint function
// class Employee{
//     print(name){
//         this.empName=name;
//         console.log(name);
//     }

//     specialPrint(){
//         console.log(this.empName);

//     }
// }

// const employee = new Employee();
// // employee.print("Dharani");
// employee.specialPrint();

// const employee2 = new Employee();
// employee2.print("Sudhakar");

// //SETTER must received a parameter.
// class Employee {
//     set employeeName(name){
//         this.name=name;
//     }
//     speacialPrint(){
//         console.log("Special Name -"+ this.name);
//     }
// }

// const employee = new Employee();
// employee.employeeName = "Dharani";// we send the argument in = not inside the () like function.
// employee.speacialPrint()

// //SETTER must return a value but not have parameters.
// class Employee {
//     name="abc"
//     set employeeName(name){
//         this.name=name;
//     }
//     get employeeName(){
//         return this.name;
//     }
//     speacialPrint(){
//         console.log("Special Name -"+ this.name);
//     }
// }

// const employee = new Employee();
// // employee.employeeName = "Dharani";// we send the argument in = not inside the () like function.
// // employee.speacialPrint()
// // employee.employeeName = "Sudhakar"
// console.log(employee.employeeName);

// //Private properties is denoted as #variable and we can not change the "value" of the private variable outside the class.
// class Employee {
//   #name = "abc";
//   #salary = "500";
//   //   set employeeName(name) {
//   //     this.#name = name;
//   //   }
//   set employeeName(name) {
//     this.#name = "Name : " + name;
//   }
//   get employeeName() {
//     return this.#name;
//   }
//   get employeesalary() {
//     return "₹"+this.#salary;
//   }
//   speacialPrint() {
//     console.log("Special Name -" + this.#name);
//   }
// }

// const employee = new Employee();
// employee.employeeName = "Dharani"; // we send the argument in = not inside the () like function.
// // employee.speacialPrint();
// // employee.employeeName = "Sudhakar"
// employee.name = "s";
// console.log(employee.employeeName, employee.employeesalary);

// //Private methods is denoted as #function(){} and we can not change the "value" of the private function outside the class.
// class Employee {
//   #name = "abc";
//   #salary = 500;
//   set employeeName(name) {
//     this.#name = "Name : " + name;
//   }
//   get employeeName() {
//     return this.#name;
//   }
//   get employeesalary() {
//     return "₹" + this.#calculateSalary();
//   }

//   #calculateSalary() {
//     this.#salary = this.#salary + 100;
//     return this.#salary;
//   }
//   speacialPrint() {
//     console.log("Special Name -" + this.#name);
//   }
// }

// const employee = new Employee();
// employee.employeeName = "Dharani";
// console.log(employee.employeeName, employee.employeesalary);

// //Constructor is used to store the value for the class properties and methods.
// //normal constructor
// class Employee {
//   #name = "abc";
//   #salary = 500;

//   constructor(){
//     this.#name = "Dharani",
//     this.#salary = 100;
//   }

//   set employeeName(name) {
//     this.#name = "Name : " + name;
//   }
//   get employeeName() {
//     return this.#name;
//   }
//   get employeesalary() {
//     return "₹" + this.#calculateSalary();
//   }

//   #calculateSalary() {
//     this.#salary = this.#salary + 100;
//     return this.#salary;
//   }
//   speacialPrint() {
//     console.log("Special Name -" + this.#name);
//   }
// }

// const employee = new Employee();
// employee.employeeName = "Dharani";
// console.log(employee.employeeName, employee.employeesalary);

// //Constructor is used to store the value for the class properties and methods.
// //Usual way constructor
// class Employee {
//   #name;
//   #salary;

//   constructor(name, salary) {
//     ((this.#name = name), (this.#salary = salary));
//   }

//   set employeeName(name) {
//     this.#name = "Name : " + name;
//   }
//   get employeeName() {
//     return this.#name;
//   }
//   get employeesalary() {
//     return "₹" + this.#calculateSalary();
//   }

//   #calculateSalary() {
//     this.#salary = this.#salary + 100;
//     return this.#salary;
//   }
//   speacialPrint() {
//     console.log("Special Name -" + this.#name);
//   }
// }

// const employee = new Employee("Dharani", 210000);
// // employee.employeeName = "Dharani";
// console.log(employee.employeeName, employee.employeesalary);

//STATIC METHOD IS ACCESSED ONLY THE STATIC VARIABLE(PROPERTIES) AND STATIC FUNCTIONS(METHODS)
//STATIC METHOD CAN ACCESS ONLY THE STATIC PROPERTIES
// class Employee{
//     static name = "Dharani";
//     static salary = 210000;

//     static set employeeSalary(salary){
//         Employee.salary=salary;
//     }

//     static get employeeSalary(){
//         return Employee.salary;
//     }
// }
// console.log(Employee.employeeSalary);


// //ERROR : it will throw the Undefined because the non-static function access the static properties.
// class Employee{
//     static name = "Dharani";
//     static salary = 210000;

//     static set employeeSalary(salary){
//         Employee.salary=salary;
//     }

//     get employeeSalary(){
//         return Employee.salary;
//     }
// }
// console.log(Employee.employeeSalary);

// //NORMAL CLASS
// class User{
//     id:number =10;

//     constructor(x:number){
//         this.id = x;
//     }
// }

// const user = new User(20);
// console.log(user);
// console.log(user.id);

// //CLASS WITH INTERFACE(IS A SET OF RULES FOR OBJECT ONLY), HERE CLASS IS A OBJECT.
// interface personInfo {
//     id:number;
//     name:string;
// }
// class User implements personInfo{
//     id:number;
//     name:string;

//     constructor(id:number,name:string){
//         this.id=id;
//         this.name=name;
//     }
//     greet=()=>{
//         return this.name;

//     }

// }
// const user = new User(1,"Dharani");
// console.log(user);
// console.log(user.greet());
// console.log(user.id);
// console.log(user.name);



//CLASS WITH Multiple INTERFACE(IS A SET OF RULES FOR OBJECT ONLY), HERE CLASS IS A OBJECT.
interface personInfo {
    id: number;
    name: string;
}
interface AddressInfo {
    city: string;
}
class User implements personInfo, AddressInfo {
    id: number;
    name: string;
    city: string;

    constructor(id: number, name: string, city: string) {
        this.id = id;
        this.name = name;
        this.city = city;
    }
    greet = () => {
        // return `${this.id}, ${this.name}, ${this.city}`;
        return `ID:${this.id}\nName:${this.name}\nCity:${this.city}`;

    }

}
const user = new User(1, "Dharani", "CHennai");
// console.log(user);
console.log(user.greet());
// console.log(user.id);
// console.log(user.name);
// console.log(user.city);


class Student extends User {
    studentId:number;
    constructor(student:number,name:string,city:string){
        super(student,name,city)
        this.studentId=student;
    }
    print(){
        // console.log(`name is ${this.name} and the city is ${this.city}`);
        return `name is ${this.name} and the city is ${this.city}`;
        
    }

}

const student = new Student(1,"dharan","Kallakurichi");
// student.print()
console.log(student.print());
