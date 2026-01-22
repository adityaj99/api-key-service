import ApiKey from "../models/apiKey.models";
import { AppError } from "../utils/appError";
import { hashKey } from "../utils/hashKey.js";
import asyncHandler from "./asyncHandler.js";

export const apiKeyAuth = asyncHandler(async (req, _res, next) => {
  const apiKey = req.headers["x-api-key"] as string;

  if (!apiKey) {
    throw AppError("API key is missing", 401);
  }

  const hashedKey = hashKey(apiKey);

  const keyDoc = await ApiKey.findOne({ keyHash: hashedKey });

  if (!keyDoc) {
    throw AppError("Invalid API key", 403);
  }

  if (!keyDoc.isActive) {
    throw AppError("Key is revoked", 403);
  }

  (req as any).apikey = keyDoc;

  next();
});
