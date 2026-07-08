import { Sequelize } from "sequelize";
import { env } from "./env.js";

export const sequelize = new Sequelize(
    env.DB_NAME,
    env.DB_USER,
    env.DB_PASSWORD,
    {
        host: env.DB_HOST,
        port: Number(env.DB_PORT),
        dialect: env.DB_DIALECT,
        logging: false
    }
)

export const connectDb = async () => {
    try {
        await sequelize.authenticate();
        console.log(`DB connected successfully!`);

    } catch (err) {
        console.log(`DB connection failed with ${err}`);
        process.exit(1);
    }
}