import asyncHandler from "../middlewares/asyncHandler.js";
import ApiKey from "../models/apiKey.models.js";
import { AppError } from "../utils/appError.js";
import { generateApikey } from "../utils/generateApiKey.js";
import { hashKey } from "../utils/hashKey.js";

export const createApiKey = asyncHandler(async (req, res) => {
  const { name, rateLimit } = req.body;

  if (!name) {
    throw AppError("Name is required", 400);
  }

  const rawKey = generateApikey();
  const hashedKey = hashKey(rawKey);

  await ApiKey.create({
    keyHash: hashedKey,
    name,
    rateLimit: rateLimit || 100,
  });

  res.status(201).json({
    success: true,
    apiKey: rawKey,
    message: "Save this api key securely. It won't be shown again!",
  });
});
