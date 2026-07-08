"use strict";
// // type ft = {
// //     a:number,
// //     b:number
// // }
// // const mathFUnction = ({a,b}:ft)=>{
// //     console.log(a*b);
Object.defineProperty(exports, "__esModule", { value: true });
// // }
// // mathFUnction({a:10,b:5});
// // type ft = (
// //     a:number,
// //     b:number
// // )=>number
// // const mathFUnction:ft = (a,b)=>{
// //     console.log(a*b);
// //     return a+b;
// // }
// // console.log(mathFUnction(10,5));
// // type cb = (name:string,formate:(name:string)=>string)=>string;
// // let getUsers:cb = (name,formate)=>{
// //     return (formate(name))
// // }
// // console.log(getUsers("dharani",(name)=> `Hello ${name}`));
// // type filtercb = (number:[],predicate:(num:number)=>boolean)=>number[];
// // // const filterFunction = 
// let userInput:unknown;
// userInput="dharani";
// if(typeof userInput === "string"){
//     let name:string = userInput;
//     console.log(name.toLowerCase());
// }
// userInput=10;
// if(typeof userInput === "number"){
//     let num:number = userInput;
//     console.log(num);
// }
// userInput=10==10;
// if(typeof userInput === "boolean"){
//     let num:boolean = true;
//     console.log(num);
// }
// // let value: unknown = "dharani";
// // // TypeScript allows this (no compile error)
// // console.log(value.toFixed(2));
// type User = {
//   id: number;
//   name: string;
// };
// function findUser(id: number): User | undefined {
//   if (id === 2) {
//     return { id: 1, name: "Dharani" };
//   }
//   return undefined; // user not found
// }
// console.log(findUser(2));
function throwPaymentError(message) {
    throw new Error(message);
}
// throwPaymentError("err")
function processPayment(amount) {
    if (amount <= 0) {
        throwPaymentError("Invalid amount");
    }
    console.log("Payment Successful");
}
processPayment(102);
//# sourceMappingURL=index.js.map