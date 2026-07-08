const mydisplay = (resval)=>{
    console.log(resval);
}

const add=(a,b,mycall)=>{
    let sum=a+b;
    mycall(sum);
}

add(5,8,mydisplay)