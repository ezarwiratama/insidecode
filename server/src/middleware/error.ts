import type {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from "express";
import { ZodError } from "zod";

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

export const asyncHandler =
  (
    handler: (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => Promise<unknown>,
  ): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };

export const notFoundHandler = (
  req: Request,
  res: Response,
): void => {
  res.status(404).json({
    status: "error",
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
};

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (error instanceof ZodError) {
    res.status(400).json({
      status: "error",
      message: "Data yang dikirim belum valid.",
      errors: error.flatten().fieldErrors,
    });
    return;
  }

  if (error instanceof ApiError) {
    res.status(error.statusCode).json({
      status: "error",
      message: error.message,
    });
    return;
  }

  console.error("[inside-code-api]", error);
  res.status(500).json({
    status: "error",
    message:
      "Terjadi kendala di server. Coba beberapa saat lagi atau hubungi kami via WhatsApp.",
  });
};
