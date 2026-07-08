import type { CorsOptions } from "cors";

export const corsOption:CorsOptions={
    origin:["http://localhoast:3000","http://localhoast:5173"],
    methods:["GET","POST","PUT","DELET"],
    allowedHeaders:["Content-Type","Authorization"],
    credentials:true,
};