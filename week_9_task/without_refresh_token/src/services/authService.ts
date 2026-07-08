import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/userRepositorie.js";
import { RoleRepository } from "../repositories/roleRepositorie.js";
import { UserRoleRepository } from "../repositories/userRoleRepositorie.js";
import { env } from "../config/env.js";

const userRepo = new UserRepository();
const roleRepo = new RoleRepository();
const userRoleRepo = new UserRoleRepository();

export class AuthService{
    //public normal user can register
    async register(data:{name:string;email:string;password:string}){
        const existing = await userRepo.findByEmail(data.email);
        if(existing){
            throw new Error("User already exists");
        }

        const hashedPassword = await bcrypt.hash(data.password,10);
        const user = await userRepo.createUser({
            ...data,password:hashedPassword
        });

        //assign user role to new user
        const role = await roleRepo.findByName("user");

        if(!role){
            throw new Error("Default role not found");
        }

        await userRoleRepo.assignRole(user.id,role.id)  //.add
        return user;
    }

    //public normal user can login
    async login(email:string, password:string){
        const user = await userRepo.findByEmail(email);
        if(!user){
            throw new Error("User not found");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            throw new Error("Invalid password");
        }

        const token = jwt.sign(
            {id:user.id},env.JWT_SECRET,{expiresIn:"1h"}
        );

        return {user:{
            id:user.id,
            name:user.name,
            email:user.email,
        },token}
    }
}