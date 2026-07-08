require('dotenv').config();
const http = require('http');

const port = process.env.PORT || 3001;
const appName = process.env.APP_NAME || 'DEFAULT_APP';
const host='localhost';
console.log(port);

const server = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end(`Welcome to ${appName} running on port ${port}\n`);
})

server.listen(port,host,(err)=>{
    if(err){ 
        console.log(err.message);
        
    }else{
        console.log(`${appName} is running at http://${host}:${port}`);
    }
})