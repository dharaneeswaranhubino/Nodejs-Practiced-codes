import express from "express";
const app = express();
const PORT = 3001;
app.use(express.json());

const users = [];

app.get("/", (req, res) => {
  res.send({ msg: "Hello Dharani!!!" });
});
app.get("/api/users", (req, res) => {
  res.send(users);
});

app.post("/api/users", (req, res) => {
  // body, create new value(object), push to the array, send it using res.send()
  const { body } = req;
  const newUsers = {
    id: users.length === 0 ? 1 : users[users.length - 1].id + 1,
    ...body,
  };
  users.push(newUsers);
  // res.send(newUsers);
  res.send(users);
});

app.put("/api/users/:id", (req, res) => {
  // reqid, id's index, body for assign the body value to the respected id's, update the new value to the id's Index;
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).send(`bad request, Invalid ID`);
  }
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex == -1) {
    res.status(404).send({ msg: "User Not Found" });
  }
  const { body } = req;
  users[userIndex] = { id: id, ...body };
  return res.status(204).send({ msg: "User Updated" });
});

app.patch("/api/users/:id", (req, res) => {
  //reqid, id's index, body for assign the body value to the respected id's, update the new value to the ID's Index
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).send("Bade request, Invalid ID");
  }
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    res.status(404).send({msg:"User is Not Found"});
  }
  const { body } = req;
  console.log(body);

  users[userIndex] = { ...users[userIndex], ...body };
  return res.status(204).send("User Info Updated");
});

app.delete("/api/users/:id", (req, res) => {
  //reqId, match index(reqId == user.id), use splice to remove the matched index(splice(id(index),count(1 or 2 or ...)))
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send("Bad request, Invalid ID");
    }
    const userIndex = users.findIndex((user)=>user.id === id);
    if(userIndex === -1){
        res.status(404).send({msg:"User Not Foud"})
    }
    users.splice(userIndex,1);
    res.status(200).send({msg:"Data Deleted"});
});
app.listen(PORT, (err) => {
  if (err) {
    console.log(err.message);
  }
  console.log(`server running on port ${PORT}`);
});
