const http=require('http');
const fs=require('fs');
const path=require('path');
const { log } = require('console');

const port=3000;
const host='localhost';

const server = http.createServer((req,res)=>{
    fs.writeFile('./text.txt','hello Dharani!!!',(err)=>{
        if(err){
            console.log(err.message);
            res.end();
            
        }else{
            console.log("File Created");
            res.end();
            
        }
    })

    fs.readFile('text.txt','utf-8',(err,data)=>{
        if(err){
            console.log(err.message);
            res.end();
        }else{
            console.log(data);
            res.end();
            
        }
    })
})
server.listen(port,host,(err)=>{
    if(err){
        log(err.message);
    }else{
        console.log('server is running on http://'+host+':'+port);
    }
})