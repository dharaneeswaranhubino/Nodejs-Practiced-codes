"use strict";
// class Employee{
//     name:string;
//     private _age:number;
Object.defineProperty(exports, "__esModule", { value: true });
//     constructor(name:string,age:number){
//         this.name=name;
//         this._age=age;
//     }
//     get age(){
//         return this._age;
//     }
//     set age(value:number){
//         this._age=value
//     }
//     printName(){
//         console.log(this.name);
//     }
// }
// const employee = new Employee("Dharani",22);
// employee.age=23;
// // console.log(employee);
// employee.printName();
//READ ONLY
// class Employee{
//     readonly _name:string;
//     _age:number;
//     constructor(name:string,age:number){
//         this._name=name;
//         this._age=age;
//     }
//     get name(){
//         return this._name;
//     }
//     // set name(value:string){
//     //     this._name =value;
//     // }
//     // get age(){
//     //     return this._age;
//     // }
//     // set age(value:number){
//     //     this._age=value
//     // }
//     printName(){
//         console.log(this._name); 
//     }
// }
// const employee = new Employee("Dharani",22);
// // employee.age=23;
// // employee.name="sudhakar";
// // console.log(employee);
// employee.printName();
//ACCESS MODIFIERS (PUBLIC(by default all properties are public), PRIVATE, PROTECTED)
// here we dont need to use the public because the bydefault all are in public
//We cannot "access" the "private" properties "outside the class" 
// PRIVATE(WE CAN ACCESS THE PROPERTIEC INSIDE THE CLASS ONLY)
// class Employee {
//     _name:string;
//     private _age:number;
//     constructor(name:string, age:number){
//         this._name=name;
//         this._age=age;
//     }
//     get(){
//         return this._name;
//     }
//     set(value:string){
//         this._name=value;
//     }
//     private printName(){
//         console.log(`Name: ${this._name}`);
//     }
// }
// const employee =  new Employee("Dharani",23);
// // employee._age=21; //here we cannot access the PROTECTED properties for change the value 
// // employee.printName()
// class Emp1 extends Employee{
//     showName(){
//         this.printName(); // this threw error like (Property 'printName' is private and only accessible within class 'Employee'.)
//     }
// }
// const emp1=new Emp1("Sudhakar",26)
// emp1.showName()
// const employee =  new Employee("Dharani",23);
// // employee._age=21; here we cannot access the private properties for change the value 
// employee.printName()
//PROTECTED(WE CAN ACCESS THE PROPERTIEC INSIDE THE CLASS AND THE DERIVED CLASS OF THIS CLASS)
// class Employee {
//     _name:string;
//     protected _age:number;
//     constructor(name:string, age:number){
//         this._name=name;
//         this._age=age;
//     }
//     get(){
//         return this._name;
//     }
//     set(value:string){
//         this._name=value;
//     }
//     protected printName(){
//         console.log(`Name: ${this._name}`);
//     }
// }
// const employee =  new Employee("Dharani",23);
// // employee._age=21; //here we cannot access the PROTECTED properties for change the value 
// // employee.printName()
// class Emp1 extends Employee{
//     showName(){
//         this.printName();
//     }
// }
// const emp1=new Emp1("Sudhakar",26)
// emp1.showName()
//STATIC(we cannot access this static properties by using any objects(methods, this., new(), employees))
//then only way is to access the static properties is by using the class Name like(Employee._age);
//THAT'S WHY WE SAY "Static Belong to class not object".
//WHY we use static => if we need to set same value for the all the properties
// class Employee {
//     static _name:string;
//     _age:number;
//     constructor(name:string, age:number){
//         Employee._name=name;
//         this._age=age;
//     }
//     get(){
//         return Employee._name;
//     }
//     set(value:string){
//         Employee._name=value;
//     }
//     printName(){
//         console.log(`age: ${this._age}`);
//     }
// }
// const employee:Employee =  new Employee("Sudhakar",26);
// const employee1:Employee =  new Employee("Dharani",28);
// Employee._name="hubino";
// employee.printName()
// console.log(Employee._name);
