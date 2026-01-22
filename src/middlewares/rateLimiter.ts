import { redisClient } from "../config/redis";
import { AppError } from "../utils/appError";
import asyncHandler from "./asyncHandler";

export const rateLimiter = asyncHandler(async (req, res, next) => {
  const apiKey = (req as any).apikey;

  if (!apiKey) {
    throw AppError("API key context missing", 500);
  }

  const limit = apiKey.rateLimit;
  const apiKeyId = apiKey._id.toString();

  const hour = new Date().getHours();
  const redisKey = `rate:${apiKeyId}:${hour}`;

  const count = await redisClient.incr(redisKey);

  if (count === 1) {
    await redisClient.expire(redisKey, 3600);
  }

  if (count > limit) {
    throw AppError("Rate limit exceeded", 429);
  }

  apiKey.usageCount += 1;
  apiKey.lastUsedAt = new Date();

  await apiKey.save();

  next();
});
