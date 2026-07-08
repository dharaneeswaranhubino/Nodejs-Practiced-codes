import express from "express";
import indexRouter from "./routes/index.routes.js";
import { globalErrorHandler,notFoundHandler } from "./middleware/auth.middleware.js";
// import cookieParser from "cookie-parser"

const app = express();

//Middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// app.use(cookieParser("helo"));
//Routes
app.use("/api",indexRouter);

//404 Handler (must be before error handler)
app.use(notFoundHandler)
//Error Handler(must be last)
app.use(globalErrorHandler);

export default app;