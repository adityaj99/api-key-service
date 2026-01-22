import express from "express";
import { getProtectedData } from "../controllers/data.controllers.js";
import { apiKeyAuth } from "../middlewares/apiKeyAuth.js";
import { rateLimiter } from "../middlewares/rateLimiter.js";
const router = express.Router();

router.get("/", apiKeyAuth, rateLimiter, getProtectedData);

export default router;
