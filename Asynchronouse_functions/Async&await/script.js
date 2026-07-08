// FOR SEQUENTIAL EXECUTION
// const data = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         const name="John";
//         if(name){
//             resolve(name);
//         }else{
//             reject("No name found");
//         }
//     },1000)
// })

// const getUserDetails = (name) =>{
//     const UserDetails = new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             const userDeails = [{name:"John", age:30, city:"New York"}];
//             const user = userDeails.find((user)=>user.name === name)
//             if(user){
//                 resolve(user);
//             }else{
//                 reject("User not found");
//             }
//         },1000)
//     })
//     return UserDetails;
// }

// const output =  async()=>{
//     try{
//         const name= await data;
//         console.log(name);
//         const userDeails = await getUserDetails(name);
//         console.log(userDeails);
//         console.log("Test");
        
//         }catch(err){
//         console.log(err.message);
//         }finally{
//         console.log("finally");
        
//         }
// }

// output();

// const data = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const name = "John";
//         if (name) {
//             resolve(name);
//         } else {
//             reject("No name found");
//         }
//     }, 1000);
// });

// const getUserDetails = (name) => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const userDetails = [{ name: "John", age: 30, city: "New York" }];
//             const user = userDetails.find(user => user.name === name);

//             if (user) {
//                 resolve(user);
//             } else {
//                 reject("User not found");
//             }
//         }, 1000);
//     });
// };

// const output = async () => {
//     try {
//         const name = await data;
//         console.log(name);

//         const user = await getUserDetails(name);
//         console.log(user);

//     } catch (err) {
//         console.log(err);
//     } finally {
//         console.log("finally");
//     }
// };

// output();



//FOR PARRALLEL EXECUTION
const data = new Promise((resolve) => {
  setTimeout(() => resolve("John"), 1000);
});

const getUserDetails = (name) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "John", age: 30, city: "New York" });
    }, 1000);
  });
};

const output = async () => {
  try {
    const [name, userDetails] = await Promise.all([
      data,
      getUserDetails("John")
    ]);

    console.log(name);
    console.log(userDetails);
    console.log("Test");
  } catch (err) {
    console.log(err);
  } finally {
    console.log("finally");
  }
};

output();
