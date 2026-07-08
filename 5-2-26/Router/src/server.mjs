import express from "express";
import'dotenv/config';
import UserRouter from './routes/userRoutes.mjs'
const app = express();
// const PORT= process.env.PORT || 3005;
const PORT= 3005;

app.use(express.json())


app.use(UserRouter);


app.listen(PORT, (err)=>{
    if(err){
        console.log(err.message);
    }
    console.log(`server running on port ${PORT}`);
    
})