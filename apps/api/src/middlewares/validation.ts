import { type AnyZodObject } from 'zod';
import { type Request, type Response, type NextFunction } from 'express';

export function validateBody(schema: AnyZodObject) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({ error: true, issues: result.error.format() });
      return;
    }

    req.body = result.data;
    next();
  };
}
