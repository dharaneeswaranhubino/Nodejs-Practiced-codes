import { Sequelize } from "sequelize";
import { env } from "./env.js";

export const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASS, {
  host: env.DB_HOST,
  port: env.DB_PORT,
  dialect: env.DB_DIALECT,
  logging: false,
});

export const db_connection = async () => {
  try {
    await sequelize.authenticate();
    console.log(`DB connected successfully`);
  } catch (err) {
    console.log(`Db connection failed with error ${err}`);

    process.exit(1);
  }
};
