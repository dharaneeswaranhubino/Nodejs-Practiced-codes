// const person = require('./person');
// console.log(person);
// console.log(person.personNames);
// console.log(person.ages);

// OR

// const {personNames, ages} = require('./person'); //spread operator
// console.log(personNames);
// console.log(ages);

// console.log("Hello world from Node.js...!");

// console.log(global);

// setTimeout(()=>{
//     console.log("Hello Dharani");
// clearInterval(sti);
// },6000);

// const sti=setInterval(()=>{
//     console.log("Interval at 11:30AM");

// },2000)

// console.log(__dirname);
// console.log(__filename);

// const os= require('os');
// console.log(os.homedir());

// const fs = require("fs");
// console.log(fs);

// fs.mkdir('./docs',(err)=>{
//     if(err){
//         console.log(err.message);

//     }else
//         console.log("folder created");

// })

// fs.writeFile('./docs/file.txt','Hi Hi', (err)=>{
//     if(err){
//         console.log(err.message);
//     }else
//         console.log("File created");
// })

// fs.readFile('./docs/file.txt',(err,data)=>{
//     if(err){
//         console.log(err.message);

//     }else{
//         console.log(data.toString());

//     }
// })

// if (fs.existsSync("./docs/file.txt")) {
//   fs.readFile("./docs/file.txt", (err, data) => {
//     if (err) {
//       console.log(err.message);
//     } else {
//       console.log(data.toString());
//     }
//   });
// }


// FOR DELETE A FILE 
// if(fs.existsSync('./docs/file.tet')){
//     fs.unlink('./docs/file.tet',(err)=>{
//         if(err){
//             console.log(err.message);
            
//         }else{
//             console.log("File Deleted");
            
//         }
//     })
// }

// fs.rmdir('./docs',(err)=>{
//     if(err){
//         console.log(err.message);
        
//     }else{
//         console.log("Folder Deleted");
        
//     }
// })

// if(fs.existsSync('./docs')){
//     fs.rmdir('./docs',(err)=>{
//         if(err){
//             console.log(err.message);
//         }else{
//             console.log("Folder Deleted");
//         }
//     })
// }

