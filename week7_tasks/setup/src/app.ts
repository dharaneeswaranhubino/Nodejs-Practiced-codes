import express from "express";
import indexRoutes from "./routes/index.route.js";
import { globalErrorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use("/api",indexRoutes);

app.use(globalErrorHandler);

export default app;