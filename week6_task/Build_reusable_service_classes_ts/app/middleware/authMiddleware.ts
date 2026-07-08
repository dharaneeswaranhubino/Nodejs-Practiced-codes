import { Request, Response, NextFunction } from "express";

const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const password = req.headers["password"] as string;

  if (!password) {
    return res.status(400).send("Password required");
  }

  if (password !== process.env.API_Key) {
    return res.status(400).send("Invalid password");
  }

  next();
};

export default authMiddleware;