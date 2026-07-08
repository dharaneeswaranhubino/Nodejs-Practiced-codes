import express from "express"
const app = express();
const PORT = 3005;
app.use(express.json());

const users = [
    {id:1,prod_name:"iphone 17"},
    {id:2,prod_name:"redmi note 13 pro"},
    {id:3,prod_name:"s26"},
];

const getIndexById = (req,res,next)=>{
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send({msg:"Bad request, Invalid ID"});
    }
    const userIndex = users.findIndex((user)=>user.id === id);
    if(userIndex === -1){
        res.status(404).send({msg:"User Not Found"});
    }
    req.userIndex=userIndex;
    next();

}

app.use(getIndexById());

app.get('/',(req,res)=>{
    res.status(200).send({msg:"Hello DHarani!!!"})
})
app.get('/api/users',(req,res)=>{
    res.status(200).send(users)
})
app.get('/api/users/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send({msg:"Bad request, Invalid ID"});
    }
    const user=users.find((user)=>user.id === id);
    res.status(200).send(user)
})

app.post('/api/users',(req,res)=>{
    const {body}=req;
    const newUser = {id:users.length==0?1:users[users.length-1].id+1,...body};
    users.push(newUser)
    return res.status(201).send({msg:"New User Details Added"});
})

app.put('/api/users/:id',getIndexById,(req,res)=>{
    // const id = parseInt(req.params.id);
    // if(isNaN(id)){
    //     res.status(400).send({msg:"Bad request, Invalid ID"});
    // }
    // const userIndex = users.findIndex((user)=>user.id === id);
    // if(userIndex === -1){
    //     res.status(404).send({msg:"User Not Found"});
    // }
    const {body, userIndex}=req;
    users[userIndex]={id:users[userIndex].id,...body}
    return res.status(201).send({msg:"User details updated"});
})

app.patch('/api/users/:id',getIndexById, (req,res)=>{
    // const id=parseInt(req.params.id);
    // if(isNaN(id)){
    //     res.status(400).send({msg:"Bad request, Invalid ID"});
    // }
    // const userIndex = users.findIndex((user)=>user.id === id);
    // if(userIndex === -1){
    //     res.status(404).send({msg:"User Details Not Found"})
    // }
    const {body, userIndex}=req;
    
    users[userIndex] = {...users[userIndex],...body};
    return res.status(204).send({msg:"User Details Updated"})
})

app.delete('/api/users/:id', getIndexById,(req,res)=>{
    // const id = parseInt(req.params.id);
    // if(isNaN(id)){
    //     res.status(400).send({msg:"Bad Request, Invalid ID"});
    // }
    // const userIndex = users.findIndex((user)=>user.id === id);
    // if(userIndex === -1){
    //     res.status(404).send({msg:"Not Found"});
    // }
    const {userIndex}=req;
    users.splice(userIndex,1)
    res.status(200).send("User Detail Deleted");
})

app.listen(PORT,(err)=>{
    if(err){
        console.log("Bad Request, Invalid ID")
    }
    console.log(`server running on port ${PORT}`)
})