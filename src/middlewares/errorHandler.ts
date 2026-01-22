import { Request, Response, NextFunction } from "express";

const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  res
    .status(err.statusCode || 500)
    .json({ success: false, message: err.message || "Internal server error!" });
};

export default errorHandler;
