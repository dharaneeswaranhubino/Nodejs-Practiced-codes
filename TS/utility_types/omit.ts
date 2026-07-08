type User={
    id:number;
    name:string;
    email:string
}

type omitUser = Omit<User, "email">
export{}