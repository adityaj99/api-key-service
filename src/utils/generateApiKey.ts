import crypto from "crypto";

export const generateApikey = (): string => {
  const random = crypto.randomBytes(32).toString("hex");
  return `sk_live_${random}`;
};
