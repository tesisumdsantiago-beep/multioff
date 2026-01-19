import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export const validate =
  (schema: any) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        console.error("❌ ZOD VALIDATION ERROR:", error.flatten());

        return res.status(400).json({
          message: "Error de validación",
          errors: error.flatten(),
        });
      }

      console.error("❌ UNKNOWN VALIDATION ERROR:", error);
      return res.status(400).json({
        message: "Error de validación",
      });
    }
  };
