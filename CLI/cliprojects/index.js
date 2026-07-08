#!/usr/bin/env node

const name = process.argv[2];
console.log(name);

const add=(a,b)=>{
  return `${a} ${b}`;
}

console.log(add("Dharani","V"));

if (!name) {
  console.log("Please provide your name");
  console.log("Example: hello Dharani");
} else {
  console.log(`Hello ${name}, welcome to CLI app!`);
}