import rateLimit from "express-rate-limit";
//General rate limiter - all routes
export const generalLimiter = rateLimit({
    windowMs:15*60*1000,
    max:100,
    message:{
        success:false,
        message:"Too many requests, please try again after 15 minutes",
    },
    standardHeaders:true,
    legacyHeaders:false,
});

//Auth rate limiter - register/login routes only (strict)
export const authLimiter = rateLimit({
    windowMs:15*60*1000,
    max:10,
    message:{
        success:false,
        message:"Too many login attempt, please try again after 15 minutes",
    },
    standardHeaders:true,
    legacyHeaders:false,
});