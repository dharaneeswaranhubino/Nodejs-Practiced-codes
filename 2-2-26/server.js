const express = require("express");
const morgan = require("morgan");
const app = express();
const mor = morgan()

// app.get("/", (req, res) => {
//   console.log("hello Dharani!!!");
//   res.send("Hello Dharani!!!");
// });
// app.listen(3001, (err) => {
//   if (err) {
//     console.log(err.message);
//   } else {
//     console.log(`Server listening on port 3001`);
//   }
// });
port=3001;

// app.use((req,res, next)=>{
//     console.log(req.method);
//     console.log(req.path);
//     console.log(req.host);
//     console.log("middleWare 1");
    
//     next();
// })

app.use(morgan('tiny'))
// app.use(morgan('dev'))
// app.use((req,res, next)=>{
//     console.log("middleWare 2"); 
//     next();
// })

app.get('/',(req,res)=>{
    res.sendFile('/index.html',{root:__dirname})
})

app.get('/home',(req,res)=>{
    res.redirect('/')
})

app.use((req,res, next)=>{
    console.log("middleWare 2"); 
    next();
})

app.use((req,res)=>{
    res.status(404).send("404 error")
})

app.listen(port,(err)=>{
    if(err){
        console.log(err.message);
        
    }else{
        console.log(`Server is running on Port ${port}`);
        
    }
})
