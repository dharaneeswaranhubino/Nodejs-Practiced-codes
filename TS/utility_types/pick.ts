type User={
    id:number;
    name:string;
    email:string
}

type UserPick = Pick<User, "id" | "name">
export{}