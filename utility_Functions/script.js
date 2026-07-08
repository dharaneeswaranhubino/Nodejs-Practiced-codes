//UTILITY FUNCTIONS

//Function to check if a number is even
function isEven(num) {
    return num % 2 === 0;
}
// console.log(isEven(11), UpperCaseConverter("Dharani"));

function capitalize(str){
    return str.toUpperCase().slice(0,2);
}
// console.log(UpperCaseConverter("Dharani"));

function ConcateName(fname, lname){
    return fname.concat(lname);
}

function getCurrentYear(val){
    return new Date().getFullYear();
}
const nameValidation = (name)=>{
    const nameRegex= /^[a-zA-Z]+\.[a-zA-Z]{1,2}$/

    if(nameRegex.test(name)){
        return "Valid Name"
    }else{
        return "Invalid Name"
    }
}

console.log(isEven(11), capitalize("Dharani"), ConcateName("DHarani","Vengadesan"));
console.log(getCurrentYear());
console.log(nameValidation("Dharani.Vd"));



