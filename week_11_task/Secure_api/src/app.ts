import express from "express";
import routes from "./routes/indexRoutes.js";
import helmet from "helmet";
import cors from "cors"
import { corsOption } from "./config/cors.js";
import { generalLimiter } from "./config/rateLimit.js";
import morgan from "morgan";
import { logger } from "./config/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/requestLogger.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";


const app = express();
//security
app.use(helmet());
app.use(cors(corsOption));

//Rate limiting - apply to all routes
app.use(generalLimiter);

//HTTP request logging
app.use(morgan("dev", {
    stream: {
        write: (message) => logger.info(message.trim()),
    },
}));

//Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//serve upload file statically
app.use(requestLogger);
app.use("/uploads", express.static("uploads"));
//Routes
app.use("/api", routes);

//Add Swagger HERE (after routes, before error handler)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

//centralized error handler - must be last!
app.use(errorHandler);

export default app;