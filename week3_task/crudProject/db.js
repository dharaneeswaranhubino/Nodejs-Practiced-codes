const mysql = require('mysql2/promise');

const mysqlPool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:"dharanIselvI007",
    database:"employee_db"
})

module.exports = mysqlPool;

// mysqlPool.query("SELECT 1")
// // .then(data => console.log(data)
// .then(()=>console.log(`db connection succeeded`))
// .catch(err => console.log(`db connection failed \n ${err}`))