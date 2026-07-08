// const obj=[{
//     name:"John",
//     age:23,
//     city:"New York",

// }]

// const res=obj.map((add)=>{
//     return add.city
// })

// console.log(res);


// Normal Promisess example
// const data = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         const ans=0;
//         if(ans){
//             resolve(ans);
//         }else{
//             reject("No Data found");
//         }
//     },1000)
// })

// data
//     .then((name)=>{
//         console.log(name);
//     })
//     .catch((error)=>{
//         console.log(error);
//     })
//     .finally(()=>{
//         console.log("Test");
        
//     })

// Now With the object
// const data = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         const userDetails = [{name:"John", age:23, city:"New York"}];
//         if(userDetails){
//             resolve(userDetails);
//         }else{
//             reject("No Data found");
//         }
//     },1000)
// })

// data
//     .then((name)=>{
//         const res = name.map((items)=>{
//             return items.name;
//         })
//         console.log(res);
//     })
//     .catch((error)=>{
//         console.log(error);
//     })
//     .finally(()=>{
//         console.log("Test");        
//     })


// Now call a another function inside then()
// const data = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         const name= 'John';
//         if(name){
//             resolve(name);
//         }else{
//             reject("No Data found");
//         }
//     },1000)
// })

// getUserDetails = (name)=>{
//     const userDetails = new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             const userDetails = [{name:"John", age:23, city:"New York"}];
//             const user= userDetails.find((user)=>user.name === name);
//             if(user){
//                 resolve(user);
//             }else{
//                 reject("No Data found");
//             }
//         },1000)
//     })
//     return userDetails;

// }

// data
//     .then((name)=>{
//         getUserDetails(name).then((userDetails)=>{
//             console.log(userDetails);
            
//         })
//     })
//     .catch((error)=>{
//         console.log(error);
//     })
//     .finally(()=>{
//         console.log("Test");        
//     })


// Now call a another function inside then() with chaining
const data = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        const name= 'John';
        if(name){
            resolve(name);
        }else{
            reject("No Data found");
        }
    },1000)
})

getUserDetails = (name)=>{
    const userDetails = new Promise((resolve, reject)=>{
        setTimeout(()=>{
            const userDetails = [{name:"John", age:23, city:"New York"}];
            const user= userDetails.find((user)=>user.name === name);
            console.log("user",user);
            
            if(user){
                resolve(user);
            }else{
                reject("No Data found");
            }
        },1000)
    })
    return userDetails;

}

data
    .then((name)=>{
        return getUserDetails(name)
    }).then((userDetails)=>{
        console.log(userDetails);
        
    })
    .catch((error)=>{
        console.log(error);
    })
    .finally(()=>{
        console.log("Test");        
    })

    console.log("call Stack");
    