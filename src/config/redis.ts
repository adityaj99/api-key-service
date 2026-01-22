import { createClient } from "redis";
import dotenv from "dotenv";
dotenv.config();

export const redisClient = createClient({
  username: "default",
  password: process.env.REDIS_PASS,
  socket: {
    host: "redis-10799.crce206.ap-south-1-1.ec2.cloud.redislabs.com",
    port: 10799,
  },
});

redisClient.on("error", (err) => console.log("Redis client error", err));

export const connectRedis = async (): Promise<void> => {
  await redisClient.connect();
  console.log("Redis Cloud connected ☁️✅");
};
