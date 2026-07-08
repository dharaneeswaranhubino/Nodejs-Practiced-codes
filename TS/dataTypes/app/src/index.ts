import type employeeType = require("./Types/employee.type");
// let age: number = 20;
// let name: string = "Dharani";
// let isMajor: boolean = false;


// let subjects: string[] = ["Maths", "Physics"];

// let employeeDetails: { name: string; age: number; isMajor:boolean } = {
//   name: "Dharani",
//   age: 20,
//   isMajor:false
// };

//ALIASES
// type Employee = {name:string;age:number;isMajor:boolean}

// ALIASES FROM ANOTHER FILE
// let employees:employeeType.Employee[]= [
//     {name:"Dharani",age:20,isMajor:true},
//     {name:"Sudhakar",age:26,isMajor:false},
// ]

//UNION
// let employees:employeeType.Employee[] | null= [
//     {age:20,isMajor:true},
//     {name:"Sudhakar",age:26,isMajor:false},
// ]

// ASSERTIONS
let employees:any[]= [
    {age:20,isMajor:true},
    {name:"Sudhakar",age:26,isMajor:false},
]

// let newEmployees = employees as employeeType.Employee[];
let newEmployees = <employeeType.Employee[]>employees;

if(newEmployees[1]?.name){
    console.log(newEmployees[1].name!);
    
}
console.log(newEmployees[1]?.name);
console.log(newEmployees[0]?.isMajor);
