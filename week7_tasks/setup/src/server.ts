import app from "./app.js";
import { connectDB } from "./config/sequelize.js";
import { env } from "./config/env.js";
import "./models/task.model.js";

const startServer=async()=>{
    try{
        await connectDB();
        app.listen(env.PORT,()=>{
            console.log(`Server running on port ${env.PORT}`);
        });
    }catch(err){
        console.log(`Server faild to start: ${err}`);
        process.exit(1);
    }
};

startServer();