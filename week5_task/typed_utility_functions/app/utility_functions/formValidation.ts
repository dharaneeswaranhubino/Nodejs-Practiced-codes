interface ValidationResult {
    isValid: boolean;
    message: string;
}

interface strongPassword {
    strong: boolean,
    message: string
}

const emailValidation = (email:string):ValidationResult=>{
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!email){
        return {isValid:false, message:"Email is required"}
    }
    else if(!emailRegex.test(email)){
        return {isValid:false,message:"Email mismatched, enter the correct email please..."}
    }
    return {isValid:true, message:"access granted..."};

}

console.log(emailValidation("dharan@huino.ai"));

const passwordCheck = (passKey:string):strongPassword=>{
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    if(!passKey){
        return {strong:false,message:"Password is required"};
    }else if(!passwordRegex.test(passKey)){
        return {strong:false, message:"Password is mismatched"};
    }
    return {strong:true,message:"access granted..."}
}

console.log(passwordCheck("Dharan007!"));

const validatePhone = (phone:string):ValidationResult=>{
    const phoneRegex = /^\+91[6-9]\d{9}$/;

    if(!phone){
        return {isValid:false, message:"Phone Number is required"};
    }else if(!phoneRegex.test(phone)){
        return {isValid:false,message:"Phone Number mismatched"};
    }
    return {isValid:true,message:"access granted..."}
}

console.log(validatePhone("+918989898989"));

const validateFields = (value:string, field:string):ValidationResult=>{
    if(!value || field.trim()==""){
        return {isValid:false, message:`${field} is required`};
    }
    return {isValid:true, message:`Field: ${field} and Value: ${value} is matched`}
}

console.log(validateFields("Dharani","Name"));

