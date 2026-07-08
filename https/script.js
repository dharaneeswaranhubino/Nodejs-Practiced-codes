// const http = require('http');
// const port=3005;

// const requestHandeler = (req, res)=>{
//     console.log("Request URL", req.url);
//     res.end("Hi Mr Dharani")
// }
// const requestHandeler1 = (req, res)=>{
//     console.log("Request URL", req.url);
//     res.end("Hi Mr Dharani1")
// }

// const server= http.createServer(requestHandeler1);

// server.listen(port, (err)=>{
//     if(err){
//         console.log("something bad happened",err);
        
//     }
//     console.log("Server runnig on port",port);
// })

// const http=require('http');
// http.createServer((req,res)=>{
//     res.end("Hello world");
// }).listen(3000);


// import fs from 'fs';
const fs = require('fs');
const http = require('http');


const port=3000;
const domainName = 'localhost';

// const server = http.createServer((req, res)=>{
//     console.log("Request Made");
//     // console.log(req.url);
//     // console.log(req.method);
//     // console.log(res);

//     // res.setHeader('content-type','text/plain');
//     res.setHeader('content-type','text/html');
//     res.write("<h1>http module demo code!</h1>");
//     res.write("<h4>hi DHarani!!!</h4>");
//     res.end(); 
// })

const server = http.createServer((req,res)=>{
    console.log("Request Made");

    res.setHeader('content-type','text/html');
    fs.readFile('./index.html',(err,data)=>{
        if(err){
            console.log(err.message);
            res.end();
        }else{
            res.write(data);
            res.end();
        }
    })
    
})

server.listen(port,domainName,(err)=>{
    if(err){
        console.log(err.message);
    }
    else{
        console.log("Server is listening");
        
    }
})