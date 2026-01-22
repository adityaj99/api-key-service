import express from "express";
import {
  createApiKey,
  getApiKeyStats,
  revokeApiKey,
} from "../controllers/apikey.controllers.js";
const router = express.Router();

router.post("/", createApiKey);
router.patch("/:id/revoke", revokeApiKey);
router.get("/:id/stats", getApiKeyStats);

export default router;
