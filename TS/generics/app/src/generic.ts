// type a={
//     name:string
// }
// type b={
//     age:34 | 36 |38 |23 | "1";
//     email:string    
// }

// // let person:a&b={name:"sudhakar", age:26}
// type personType=a&b;
// let person:personType={name:"sudhakar", age:"1",email:"xyz@gmail.com"}
// console.log(person);


//Reusable Code(any)
// const toArray = (x:any,y:any,z:any)=>{
//     return [x,y,z];
// }
// let arr=toArray(1,3,2);
// console.log(arr);

//Reusable Code(Generics)
// const toArrGenerics = <T>(x:T,y:T,z:T)=>{
//     return [x,y,z];
// }
// let arr = toArrGenerics<number>(1,5,2);
// console.log(arr);

// const toArrGenerics = <T, U, V>(x: T, y: U, z: V) => {
//     return [x, y, z];
// }
// let arr = toArrGenerics<number, string, number>(1, "Sudhakar", 2);
// console.log(arr);

// const toArrGenerics = <T, U, V>(x: T, y: U, z: V) => {
//     return [x, y, z];
// }
// let arr = toArrGenerics(1, "Sudhakar", 2);
// console.log(arr);

// const toArrGenerics = <T, U, V>(x: T, y: U, z: V) => {
//     return (`x is ${typeof x}, y is ${typeof y}, z is ${typeof z}`);
// }
// let arr = toArrGenerics(1, "Sudhakar", 2);
// console.log(arr);

const toArrGenerics = <T, U, V>(x: T, y: U, z: V, w:string) => {
    return (`x is ${typeof x}, y is ${typeof y}, z is ${typeof z}, w is ${typeof w}`);
}
let arr = toArrGenerics(1, "Sudhakar", 2,"hello");
console.log(arr);