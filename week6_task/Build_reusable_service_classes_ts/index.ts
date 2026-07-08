import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./app/routes/indexRoute";
import db from "./app/config/db";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api", routes);

app.use((err: any, req: any, res: any, next: any) => {
  res.status(err.status || 500).json({
    error: "Something went wrong",
    message: err.message,
  });
});

db.query("SELECT 1")
  .then(() => {
    console.log("DB Connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection failed", err);
  });