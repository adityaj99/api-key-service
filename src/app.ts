import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import { connectRedis } from "./redis.js";
import errorHandler from "./middlewares/errorHandler.js";
const app = express();
const PORT = process.env.PORT || 3000;

dotenv.config();

connectDb();
connectRedis();

app.get("/", (_req, res) => {
  res.send("API Key Service is running...");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

app.use(errorHandler);
