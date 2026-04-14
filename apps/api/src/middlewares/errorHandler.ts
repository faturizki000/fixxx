import { type Request, type Response, type NextFunction } from 'express';

export function errorHandler(error: unknown, req: Request, res: Response, next: NextFunction): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status = error instanceof Error && 'statusCode' in error ? (error as any).statusCode : 500;
  const message = error instanceof Error ? error.message : 'Internal server error';

  // eslint-disable-next-line no-console
  console.error('[errorHandler]', message, error);

  res.status(status as number).json({
    error: true,
    message,
  });
}
