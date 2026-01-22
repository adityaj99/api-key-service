import express from "express";
import { getProtectedData } from "../controllers/data.controllers.js";
import { apiKeyAuth } from "../middlewares/apiKeyAuth.js";
const router = express.Router();

router.get("/", apiKeyAuth, getProtectedData);

export default router;
