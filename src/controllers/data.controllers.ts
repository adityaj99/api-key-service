import asyncHandler from "../middlewares/asyncHandler";

export const getProtectedData = asyncHandler(async (_req, res) => {
  res.json({
    success: true,
    message: "You accessed protected route.",
  });
});
