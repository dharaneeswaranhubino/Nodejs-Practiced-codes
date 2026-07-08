import express from "express";
import type { Request, Response } from "express"
import cors from "cors";
import path from "path";


const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Calculator API
app.post("/calculate", (req: Request, res: Response) => {
  const { expression } = req.body;

  try {
    // VERY SIMPLE evaluation (for learning only)
    const result = eval(expression);

    res.json({ result });
  } catch (error) {
    res.status(400).json({ result: "Invalid Expression" });
  }
});
// Add this line before your /calculate route
app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "calculator.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});