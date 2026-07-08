// const fs =  require('fs');
const path = require("node:path");

console.log("filename :",__filename);
console.log("dirname :",__dirname);

console.log("basename :",path.basename(__filename));
console.log("basename :",path.basename(__dirname));

console.log("extname :",path.extname(__filename));
console.log("extname :",path.extname(__dirname));

console.log("Parse :",path.parse(__filename));
console.log("Parse :",path.parse(__dirname));

console.log("format :",path.format(path.parse(__filename)));
console.log("format :",path.format(path.parse(__dirname)));

console.log("isAbsolute :",path.isAbsolute(__filename));
console.log("isAbsolute :",path.isAbsolute("./pathModules.js"));

console.log("join :",path.join("fl1","fl2","index.js"));
console.log("join :",path.join(__dirname,"data.js"));

console.log("resolve :",path.resolve("fl1","fl2","index.js"));
console.log("resolve :",path.resolve(__dirname,"data.js"));



