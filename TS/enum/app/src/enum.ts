// enum Role{
//     CUSTOMER,
//     ADMIN,
//     MODERATOR
// }

// interface user{
//     id:number
//     name:string,
//     role:Role
    
// }

// // const admin:user={id:1,role:Role.ADMIN}  //this threw error
// const admin:user={id:1,name:"Dharani",role:Role.ADMIN}
// console.log(admin);

//Real time example
// enum Role{
//     CUSTOMER,
//     ADMIN,
//     MODERATOR
// }
//  enum Permition{
//     READ,
//     WRITE,
//     READ_AND_WRITE
//  }

//  interface User{
//     id:number,
//     name:string,
//     role:Role
//  }

//  function hasPermition(user:User,permition:Permition){
//     switch(user.role){
//         case Role.ADMIN:
//             return true;
//         case Role.CUSTOMER:
//             if(permition == Permition.READ){
//                 return true
//             }else{
//                 return false
//             }
//         case Role.MODERATOR:
//             if(permition == Permition.WRITE){
//                 return true
//             }else{
//                 return false
//             }
//     }
//  }

//  const admin:User ={id:1,name:"Sudhakar",role:Role.ADMIN};
//  const customer:User ={id:1,name:"Dharani",role:Role.CUSTOMER};
//  const worker:User ={id:1,name:"Worker",role:Role.MODERATOR};

//  console.log(admin);
//  console.log(hasPermition(admin,Permition.READ_AND_WRITE));
//  console.log(customer);
//  console.log(hasPermition(customer,Permition.READ));
//  console.log(worker);
//  console.log(hasPermition(worker,Permition.WRITE));
 
 
// ENUM TYPES => Number, String, number+string
//NUMBER
//START THE FIRST VALUE FROM 10
// enum Role{
//     CUSTOMER=10,
//     ADMIN,
//     MODERATOR
// }
// START THE FIRST VALUE FROM 10 AND SECOND VALUE FROM 13
// enum Role{
//     CUSTOMER=10,
//     ADMIN=13,
//     MODERATOR
// }

//STRING
//START THE FIRST VALUE FROM STRING
// enum Role{
//     CUSTOMER="Dharani",
//     ADMIN,
//     MODERATOR
// } //IT THREW ERROR BECAUSE IF WE GIVE STRING FOR ANY CONSTANT THEN WE NEED TO PROVIDE THE VALUE FOR OTHERES ALSO
//     //WE CAN GIVE NUMBER ALSO BUT MUST NEED TO ASSIGN VALUE TO OTHERS


// enum Role{
//     CUSTOMER="Sudhakar",
//     ADMIN=13,
//     MODERATOR
// }   //it not threw error because if we add number to above constance then otheres automatically initialized as number values


//STRING + NUMBER
// enum Role{
//     CUSTOMER=10,
//     ADMIN="Sudhakar",
//     MODERATOR=12
// }

//GETTING VALUES AND KEYS OF THE ENUM CLASS (class is basically a object)
    // enum Role{
    //     CUSTOMER=10,
    //     ADMIN="Sudhakar",
    //     MODERATOR=12
    // }

    // const customerRole = Role.CUSTOMER;
    // const adminRole = Role.ADMIN;

    // //VALUES OF ENUM
    // console.log(customerRole);
    // console.log(adminRole);

    // //KEYS OF ENUM
    // console.log(Role[customerRole]);
    // // console.log(Role[adminRole]); // it threw erro because "String enums do NOT get reverse mapping(Reverse lookup)"

