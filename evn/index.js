require("dotenv").config();

const port = process.env.PORT || 3000;
const apiEndPoint = process.env.API_KEY;
const databaseUrl = process.env.DB_URL;

if(!process.env.API_KEY){
    console.log(`Missing API KEY`);
    
}else{

    // console.log(
    //   ` server is running on PORT : ${port} and the API_KEY is ${apiEndPoint} and the DB_URL is ${databaseUrl}`,
    // );
}



// let a=10;
// if(true){
//     let a=7;
// }

// console.log(a);


// const arr=[1,2,3,4,5];
// arr.forEach((num)=>{
//     console.log(num*2);
// })

// arr.map((num)=>{
//     console.log(num*3);
// })

const arr=[10,5,8,2,7];
// const normalSort = arr.sort();
// const manulaSort = arr.sort((a,b)=>b-a);
// console.log(normalSort);
// console.log(manulaSort);

// const reduceVal = arr.reduce((acc,curr)=>{
//     return acc+curr
// },5)
// console.log(reduceVal);


const fv =arr.filter((num)=>num>=10);
console.log(fv.join(","));
