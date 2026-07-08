import express from "express"
const app=express();
const port=3005;
app.use(express.json());

const users=[
    {id:1,name:"Dharani"},
    {id:2,name:"Guna"},
    {id:3,name:"Sudhakar"},
    {id:4,name:"Kumar"},
    {id:5,name:"Hubino"}
]

app.get('/',(req,res)=>{
    res.send(users)
})

app.post('/',(req,res)=>{
    console.log(req.body);
    const {body}=req;
    const newUser = {id:users[users.length-1].id+1,...body};
    users.push(newUser)
    return res.status(201).send(users)
    
})

app.listen(port,(err)=>{
    if(err){
        console.log(err.message);
    }
    else{
        console.log(`server is running on port ${port}`);
        
    }
})