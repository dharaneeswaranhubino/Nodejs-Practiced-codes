const express = require("express"),
  router = express.Router();

const service = require("../services/employeesServices");

// const db=require("../db")

// BY USING PROMISE
//   router.get('/',(req,res)=>{
//     // res.send("List of employees")
//     db.query("SELECT * FROM EMPLOYEES")
//     // .then((data)=>{
//     //     res.send(data);
//     // })
//     .then(([rows,fields])=>{
//         res.send(rows)
//     })
//     .catch((err)=>{
//         res.send(err)
//     })
//   })

// BY USING THE ASYNC/AWAIT
// router.get("/",async (req,res)=>{
//     const [rows] = await db.query("SELECT * FROM EMPLOYEES")
//     .catch((err)=>{
//         res.send(err)
//     })

//     res.send(rows);
// })

router.get("/", async (req, res, next) => {
  try {
    const employees = await service.getaAllEmployees();
    res.send(employees);
    // console.log(employees);
  } catch (err) {
    // console.log(err);
    // res.status(500).send({ error: err.message });
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const employee = await service.getaAllEmployeeGetById(req.params.id);
    if (employee.length == 0) {
      return res
        .status(404)
        .send(`Data not found for the given id ${req.params.id}`);
    }
    res.send(employee);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    // const newEmployee = await service.addEmployees(req.body);
    const { name, employee_code, salary } = await service.addEmployees(req.body);

    if (!name || !employee_code || !salary) {
      return res
        .status(400)
        .send({
          error: "Missing require fields : name, employee_code, salary",
        });
    }
    res.status(201).send(`Data created successfully`);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req,res,next)=>{
  try{
    const employee = await service.updateEmployee(req.body, req.params.id);
    if(Number(req.params.id) != Number(employee.id)){
      return res.status(404).send({error:"Given id is not matched or found"})
    }
    res.send({
      message:"Employee Data updated Successfully",
      employee:employee
    })
    
  }catch(err){
    next(err)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    const employee = await service.patchEmployee(req.body, req.params.id);
    
    res.send({
      message: "Employee updated successfully",
      employee: employee
    });
    
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const employee = await service.deleteEmployee(req.params.id);
    if (employee.affectedRows == 0) {
      res.status(404).send(`Data not found for the given id ${req.params.id}`);
    }
    console.log(employee);
    res.send("Data deleted successfully");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
