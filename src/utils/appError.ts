export type AppError = {
  message: string;
  statusCode: number;
};

export const AppError = (message: string, statusCode = 500): AppError => {
  return { message, statusCode };
};
