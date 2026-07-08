import dotenv from "dotenv";
dotenv.config();

const getEnvVar = (key:string, defaultValue?:string):string=>{
    const value = process.env[key];
    if(!value && !defaultValue){
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value || defaultValue || "";
}

export const env = {
    PORT: Number(getEnvVar("PORT","5000")),
    DB_HOST: getEnvVar("DB_HOST","127.0.0.1"),
    DB_PORT: Number(getEnvVar("DB_PORT","3306")),
    DB_NAME: getEnvVar("DB_NAME"),
    DB_USER: getEnvVar("DB_USER"),
    DB_PASSWORD: getEnvVar("DB_PASSWORD"),
    DB_DIALECT: getEnvVar("DB_DIALECT","mysql") as 'mysql',
    NODE_ENV:getEnvVar("NODE_ENV","development"),
    AUTH_PASSWORD:getEnvVar("AUTH_PASSWORD","")

};