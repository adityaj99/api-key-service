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

export const revokeApiKey = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const key = await ApiKey.findById(id);

  if (!key) {
    throw AppError("Api key not found", 404);
  }

  key.isActive = false;
  await key.save();

  res.status(200).json({
    success: true,
    message: "API key revoked successfully.",
  });
});

export const getApiKeyStats = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const key = await ApiKey.findById(id).select("-keyHash");

  if (!key) {
    throw AppError("Key not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "API key stats fetched successfully.",
    data: {
      id: key._id,
      name: key.name,
      isActive: key.isActive,
      rateLimit: key.rateLimit,
      usageCount: key.usageCount,
      lastUsedAt: key.lastUsedAt,
    },
  });
});
