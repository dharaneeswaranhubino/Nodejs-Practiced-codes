type User={
    id:number;
    name:string;
    email:string
}

const user:Readonly<User> ={
    id:1,
    name:"Dharani",
    email:"dharani@gmail.com"
}
user.name="Sudhakar"; // this throw error in compail time n ot in run time
console.log(user);

export{}