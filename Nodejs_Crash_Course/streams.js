const fs = require('fs');

// if(!fs.existsSync('./docs') || !fs.existsSync('.docs/file.txt')){
//     fs.mkdir('./docs',(err)=>{
//         if(err){
//             console.log(err.message);
//         }else{
//             console.log('folder created');
            
//         }
//     })

//     fs.writeFile('./docs/file.txt','hello Dharani',(err)=>{
//         if(err){
//             console.log(err.message);
            
//         }else{
//             console.log('file created');
            
//         }
//     })
// }
 
const readStream = fs.createReadStream('./docs/file.txt',{encoding:"utf-8"});
const writeStream = fs.createWriteStream('./docs/copyfile.txt');

// readStream.on('data',(buffer)=>{
//     console.log("\nbuffer\n");
//     // console.log(buffer);    
// })


readStream.on('data',(chunk)=>{
    writeStream.write('\n New Chunk \n');
    writeStream.write(chunk)
})


