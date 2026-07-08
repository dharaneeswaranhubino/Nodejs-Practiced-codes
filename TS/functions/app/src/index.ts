// import type employeeType = require("./Types/employee.type");
import type { Employee } from "./Types/employee.type";
// import type employeeType = require("./Types/employee.type");

// const person:employeeType.Employee ={
//     name:"Dharani",
//     age:20,
//     isMajor:false
// }

// // function printPerson(name:string ="Default Name", age:number,isMajor:boolean):void{
// //     console.log(name);
// //     console.log(age);
// //     console.log(isMajor);
    
// // }

// // printPerson(undefined,22,true);

// //Optional Parameter optional parameters not allow the following require parameters
// // function printPerson(name:string ="Default Name",isMajor:boolean, age?:number):void{
// //     console.log(name);
// //     console.log(isMajor);
// //     console.log(age);   
// // }

// // printPerson("Sudahkar",false);
// // printPerson(undefined,true,20);


// // //Optional Parameter only allow optional parameters following.
// // function printPerson(name:string ="Default Name", age?:number, isMajor?:boolean):void{
// //     console.log(name);
// //     console.log(age);   
// //     console.log(isMajor);
// // }

// // // printPerson("Sudahkar",20);
// // printPerson("Sudhakar",undefined,true);

//RETURNING A VALUE

// const person:employeeType.Employee = {
//     firstName: "Dharanees",
//     lastName: "V",
//     age: 22,
//     isMajor:true 
// }

// function getFullName(fName:string | null, lName:string | null):string{
//     const fullName = fName+" "+ lName;
//     return fullName
// }
// // function getFullName(fName:string, lName:string):string{
// //     const fullName = fName+" "+ lName;
// //     return fullName
// // }

// const fullName=getFullName(person.firstName,person.lastName)
// console.log(fullName);

//TYPE CASTING
// const person:employeeType.Employee = {
//     firstName: null,
//     lastName: "V",
//     age: 22,
//     isMajor:true 
// }
// function getFullName(fName:string, lName:string):string{
//     const fullName = fName+" "+ lName;
//     return fullName
// }
// // function getFullName(fName:string, lName:string):string{
// //     const fullName = fName+" "+ lName;
// //     return fullName
// // }

// const fullName:string=getFullName(person.firstName as string,person.lastName as string)
// console.log(fullName);

//SEND OBJECT AS A ARGUMENT TO A PARAMETER
// const person:Employee = {
//     firstName: "Dharanees",
//     lastName: "V",
//     age: 22,
//     isMajor:true 
// }

// function getFullName(person:Employee):string{
//     const fullName = person.firstName+" "+person.lastName;
//     return fullName;
// }

// const fullName:string = getFullName(person);
// console.log(fullName);

//RSET PARAMETER
// function test(...names:string[]){  //mostly avoid the "any" type
//     console.log(names);
    
// }

// test("Dharani","Sudhakar","Kumar","Hubino");

//ANONYMOUS FUNCTION
const person:Employee = {
    firstName: "Dharanees",
    lastName: "V",
    age: 22,
    isMajor:true 
}

//Anonymous function
// const getFullName = function(person:Employee):string{
//     const fullName = person.firstName+" "+person.lastName;
//     return fullName;
// }
//arow function
// const getFullName = (person:Employee):string=>{
//     const fullName = person.firstName+" "+person.lastName;
//     return fullName;
// }

// const fullName:string = getFullName(person);
// console.log(fullName);

// //RSET PARAMETER Array return
// function test(...names:string[]){  //mostly avoid the "any" type
//     return names
    
// }

// const AllNames:string[] = test("Dharani","Sudhakar","Kumar","Hubino");
// console.log(AllNames);

//RSET PARAMETER object return
// const getFullName = (person:Employee):Employee=>{
//     // const fullName = person.firstName+" "+person.lastName;
//     return person;
// }

// const fullName:Employee = getFullName(person);
// console.log(fullName);
