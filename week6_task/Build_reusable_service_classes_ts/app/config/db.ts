import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.DB_PASS_kEY || !process.env.DB_NAME) {
  throw new Error("Missing DB environment variables");
}

const mysqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASS_kEY,
  database: process.env.DB_NAME,
});

export default mysqlPool;