import express from "express";

const app=express();
const port=3000;

const users=[
    {id:1,username:"Dharani"},
    {id:2,username:"Guna"},
    {id:3,username:"Sudhagar"},
    {id:4,username:"Kumar"},
    {id:5,username:"Hubino"},
]

app.get('/',(req,res)=>{
    res.send({msg:"Root is owned by Dharani"})
})

app.get('/api/users',(req,res)=>{
    res.send(users)
})

app.get("/api/users/:id",(req,res)=>{
    const reqid = parseInt(req.params.id);
    // console.log(req.params.id);
    if(isNaN(reqid)){
        res.status(400).send(`Bad requested`)
    }
    const user = users.find((user)=>user.id===reqid);
    if(user){
        res.send(user);
    }
    return res.status(404).send("User Not Found")
    
})

app.listen(port,(err)=>{
    if(err){
        console.log(err.message);
    }else{
        console.log(`Server is running on port ${port}`);
    }
})