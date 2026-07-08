import express from "express";

const app = express();
const port = 3001;

const users = [
  { id: 1, name: "Dharani" },
  { id: 2, name: "Guna" },
  { id: 3, name: "Sudhakar" },
  { id: 4, name: "Kumar" },
  { id: 5, name: "Hubino" },
];
const products = [
  { id: 1, name: "iPhone 16" },
  { id: 2, name: "Samsung s26" },
  { id: 3, name: "Dell Alienware" },
  { id: 4, name: "Hp 360" },
  { id: 5, name: "Hubino produt" },
];

// app.get("/", (req, res) => {
//   res.send({ msg: "Dharani!" });
// });

// app.get('/api/users',(req,res)=>{
//     res.send(users)
// })
// app.get("/api/products", (req, res) => {
//   res.send(products);
// });
// RouteParams
// app.get('/api/users/:id',(req,res)=>{
//     // console.log(req.params.id);
//     const reqid=parseInt(req.params.id);
//     if(isNaN(reqid)){
//         res.status(400).send("Bad request");
//     }

//     const user=users.find((user)=>user.id===reqid)
//     if(user){
//         res.send(user)
//     }
//     return res.status(404).send("Not FOund")
// })

// QueryParams
// app.get("/api/users",(req,res)=>{
//     const {query:{filter,value}} = req;
//     // console.log(filter,value);
//     const queryval=users.filter((user)=>user[filter].includes(value));
//     if(filter && value){
//         return res.send(queryval);

//     }
//     // res.send(users)

// })

// FOr Handle both the id and name(number and string)
// app.get("/api/users", (req, res) => {
//   const {
//     query: { filter, value },
//   } = req;

//   if (filter && value) {
//     const queryval = users.filter((user) => {
//       const fieldValue = user[filter];

//       // Handle string fields (like name)
//       if (typeof fieldValue === "string") {
//         return fieldValue.toLowerCase().includes(value.toLowerCase());
//       }

//       // Handle number fields (like id)
//       if (typeof fieldValue === "number") {
//         return fieldValue === parseInt(value);
//       }

//       return false;
//     });

//     return res.send(queryval);
//   }

//   return res.send(users);
// });

// For product objects
app.get("/ ", (req, res) => {
  const {
    query: { filter, value }
  } = req;
    //   console.log(filter,value);
      const queryval=products.filter((product)=>product[filter].toLowerCase().includes(value));
      if(filter && value){
          return res.send(queryval);
      }
});

app.listen(port, (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log(`server running on port ${port}`);
  }
});
 