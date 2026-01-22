import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import { connectRedis } from "./config/redis.js";
import errorHandler from "./middlewares/errorHandler.js";
const app = express();
const PORT = process.env.PORT || 3000;

import apiKeyRoute from "./routes/apiKey.routes.js";
import dataRoute from "./routes/data.routes.js";

dotenv.config();

connectDb();
connectRedis();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("API Key Service is running...");
});

app.use("/api/keys", apiKeyRoute);
app.use("/api/data", dataRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

app.use(errorHandler);
