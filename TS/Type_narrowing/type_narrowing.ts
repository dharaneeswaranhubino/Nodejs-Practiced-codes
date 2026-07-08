// function print(value:string | number){
//     if(typeof value == "string"){
//         console.log(value.toUpperCase());
        
//     }else{
//         console.log(value.toFixed(2));
//         console.log(value.toPrecision(2));
//         console.log(value.toExponential(1));
        
//     }
// }
// print("dharani");
// print(3.142532342);

function handle(value:Date | Error){
    if(value instanceof Date){
        console.log(value.getFullYear());
        
    }else{
        console.log(value.message);
        
    }
}

handle(new Date("2016-04-29"));
handle(new Error("Something went wrong"));