import { Sequelize } from "sequelize";
import { env } from "./env.js";

export const sequelize = new Sequelize(
    env.DB_NAME,
    env.DB_USER,
    env.DB_PASSWORD,
    {
        host:env.DB_HOST,
        port:Number(env.DB_PORT),
        dialect:env.DB_DIALECT ,
        logging:false //is SQL queries need print console or not?
    }
);

export const connectDB = async()=>{
    try{
        //test DB connection
        await sequelize.authenticate();
        console.log("DB connected successfully");

        //sync models -> create tables if missing
        await sequelize.sync();
        console.log("All model synchronize successfully!");
        
        
    }catch(err){
        console.log("DB connection failed:", err);
        process.exit(1);// it force to stop server because if the DB connection is failed then server no need to run
        
    }
};
