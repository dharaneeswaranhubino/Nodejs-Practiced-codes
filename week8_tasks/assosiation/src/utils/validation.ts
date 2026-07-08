export const emailRegex=/^[^\s@]+@[^\s@]+\.[^s@]+$/;
export const phoneRegex = /^[0-9]{10,15}$/;

export const isValidEmail = (email:string):boolean=>{
    return emailRegex.test(email);
}

export const isValidPhone = (phone:string):boolean=>{
    return phoneRegex.test(phone);
}

export const isValidPrice = (price:number):boolean=>{
    return price>0 && price<=999999.99;
}

export const isValidStock = (stock:number):boolean=>{
    return stock>0 && stock<=999999;
}

export const isValidId = (id:any):boolean=>{
    const numId = Number(id);
    return !isNaN(numId) && numId>0
}