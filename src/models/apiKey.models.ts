import mongoose, { Document, Schema } from "mongoose";

export interface IApiKey extends Document {
  keyHash: string;
  name: string;
  isActive: boolean;
  rateLimit: number;
  usageCount: number;
  lastUsedAt?: Date;
}

const keySchema = new Schema<IApiKey>(
  {
    keyHash: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    isActive: {
      type: Boolean,
      default: true,
    },
    rateLimit: {
      type: Number,
      default: 100,
    },
    usageCount: {
      type: Number,
      default: 0,
    },
    lastUsedAt: { type: Date },
  },
  { timestamps: true },
);

export default mongoose.model<IApiKey>("ApiKey", keySchema);
