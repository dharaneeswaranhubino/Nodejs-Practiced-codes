import express from "express";
import mysql from "mysql2"
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"dharanIselvI007",
    database:"crud_test"
})

app.get("/",(req,res)=>{
    const val="SELECT * FROM BOOKS"
    res.send(val);
})
app.get("/books",(req,res)=>{
    const gq="SELECT * FROM BOOKS"
    db.query(gq,(err,data)=>{
        if(err){
            return res.json(err)
        }else{
            res.send(data);
        }
    })
})

app.post("/BOOKS",(req,res)=>{
    const pq = "INSERT INTO BOOKS(`TITLE`,`DESC`,`PRICE`,`COVER`) VALUES(?)"
    // const values = [`TITLE FROM BACKEND`,`DESC FROM BACKEND`,`COVER PIC FROM BACKEND`]
    const values = [req.body.title,req.body.desc,req.body.price,req.body.cover];
    db.query(pq,[values],(err,data)=>{
        if(err){
            res.json(err);
        }else{
            // res.send(data);
            res.status(201).json({message:"book has been created successfully!"});
        }
    })
})

app.delete("/books/:id",(req,res)=>{
    const bookId = req.params.id;
    const dq = "DELETE FROM BOOKS WHERE ID = ?"
    db.query(dq,[bookId],(err,data)=>{
        if(err){
            res.status(500).json({error:err});
        }else{
            res.json("book has been deleted successfully!")
        }
    })
})

app.put("/books/:id",(req,res)=>{
    const bookId = req.params.id;
    const uq = "UPDATE BOOKS SET `TITLE`=?, `DESC`=?, `PRICE`=?, `COVER`=? WHERE ID = ?"
    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover,

    ]
    db.query(uq,[...values,bookId],(err,data)=>{
        if(err){
            res.json({error:err});
        }else{
            res.json("Book has been update successfully!")
        }
    })
})


app.listen(5000,()=>{
    console.log("Connected to backend!");  
})