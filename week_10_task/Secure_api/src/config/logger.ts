// // import { timeStamp } from "node:console";
// // import winston from "winston";

// // export const logger = winston.createLogger({
// //     level: "info",
// //     format: winston.format.combine(
// //         winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
// //         winston.format.printf(({ timestamp, level, message, ...meta }) => {
// //             const metaString = Object.keys(meta).length > 0 ? JSON.stringify(meta) : "";
// //             return `[${timestamp}] ${level.toUpperCase()}: ${message} ${metaString}`
// //         })
// //     ),
// //     transports: [
// //         //Show logs in terminal
// //         new winston.transports.Console(),

// //         //Save all logs to combined.log
// //         new winston.transports.File({ filename: "logs/combined.log" }),

// //         //Save only error logs to error.log
// //         new winston.transports.File({
// //             filename: "logs/error.log",
// //             level: "error",
// //         }),
// //     ],
// // });


// import winston from "winston";

// const { combine, timestamp, errors, json } = winston.format;

// interface LogMeta {
//   body?: {
//     password?: string;
//     token?: string;
//     [key: string]: any;
//   };
//   [key: string]: any;
// }

// const maskSensitive = winston.format((info: winston.Logform.TransformableInfo) => {
//   const meta = info as LogMeta;

//   if (meta.body?.password) meta.body.password = "***";
//   if (meta.body?.token) meta.body.token = "***";

//   return info;
// });

// export const logger = winston.createLogger({
//   level: "info",

//   format: combine(
//     timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
//     errors({ stack: true }),
//     maskSensitive(),
//     json()
//   ),

//   transports: [
//     new winston.transports.Console(),
//     new winston.transports.File({ filename: "logs/combined.log" }),
//     new winston.transports.File({
//       filename: "logs/error.log",
//       level: "error",
//     }),
//   ],
// });


import winston from "winston";

const { combine, timestamp, errors, printf } = winston.format;

type LogInfo = winston.Logform.TransformableInfo & {
  body?: {
    password?: string;
    token?: string;
    [key: string]: unknown;
  };
};

const maskSensitive = winston.format((info: winston.Logform.TransformableInfo) => {
  const log = info as LogInfo;

  if (log.body?.password) log.body.password = "***";
  if (log.body?.token) log.body.token = "***";

  return log;
});

const customFormat = printf(({ timestamp, level, message, ...meta }) => {
  const payload =
    Object.keys(meta).length > 0
      ? "\n" + JSON.stringify(meta, null, 2)
      : "";

  return `[${timestamp}] ${level.toUpperCase()}: ${message}${payload}`;
});

export const logger = winston.createLogger({
  level: "info",   //error > warn > info > http > verbose > debug > silly

  format: combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    errors({ stack: true }),
    maskSensitive(),
    customFormat
  ),

  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/combined.log" }),
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),
  ],
});