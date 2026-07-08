const db = require("../db");

module.exports.getaAllEmployees = async () => {
  try {
    const [records] = await db.query(`SELECT * FROM EMPLOYEES`);
    return records;
  } catch (err) {
    throw err;
  }
};

module.exports.getaAllEmployeeGetById = async (id) => {
  try {
    // const [record] = await db.query(`SELECT * FROM EMPLOYEES WHERE ID = ${id}`); this may drop the table some times so  Use Parameterized Queries
    const [record] = await db.query(`SELECT * FROM EMPLOYEES WHERE ID = ?`, [
      id,
    ]);
    return record;
  } catch (err) {
    throw err;
  }
};

module.exports.addEmployees = async (empData) => {
  // const {body, id} = req;
  // const newEmployee = {id: employees[employees.length -1].id+1, ...body}
  // employees.push(newEmployee);
  // return employees;
  try {
    const [record] = await db.query(
      `INSERT INTO EMPLOYEES (name, employee_code, salary) VALUES (?,?,?)`,
      [empData.name, empData.employee_code, empData.salary],
    );

    return { id: record.insertId, ...empData };
  } catch (err) {
    throw err;
  }
};

module.exports.updateEmployee = async (empData, id) => {
  try {
    const [existEmpData] =await db.query(`SELECT * FROM EMPLOYEES WHERE id=?`, [id]);
    if (existEmpData.length == 0) {
      const error = new Error(`Employee data not found for this id : ${id}`);
      error.status = 404;
      throw error;
    }

    if(empData.name || empData.employee_code || empData.salary){
      const error = new Error("Some field value is missing");
      error.status=400;
      throw error;
    }
    const [record] = await db.query(
      `UPDATE EMPLOYEES SET name=?, employee_code = ?, salary = ? WHERE id = ?`,
      [empData.name, empData.employee_code, empData.salary, id],
    );
    return { id: id, ...empData };
  } catch (err) {
    throw err;
  }
};

module.exports.patchEmployee = async (empData, id) => {
  // Check if employee exists
  const [existing] = await db.query(
    "SELECT * FROM EMPLOYEES WHERE id = ?", 
    [id]
  );
  
  if (existing.length === 0) {
    const error = new Error("Employee not found");
    error.status = 404;
    throw error;
  }

  // Build dynamic update query
  const updates = Object.keys(empData).map(key => `${key} = ?`);
  const values = Object.values(empData);

  if (updates.length === 0) {
    const error = new Error("No fields to update");
    error.status = 400;
    throw error;
  }

  // Execute update
  await db.query(
    `UPDATE EMPLOYEES SET ${updates.join(", ")} WHERE id = ?`,
    [...values, id]
  );

  // Return updated employee
  const [updated] = await db.query(
    "SELECT * FROM EMPLOYEES WHERE id = ?",
    [id]
  );

  return updated[0];
};

module.exports.deleteEmployee = async (id) => {
  try {
    const [record] = await db.query(`DELETE FROM EMPLOYEES WHERE ID = ?`, [id]);
    return record;
  } catch (err) {
    throw err;
  }
};
