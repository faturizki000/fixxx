import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import type { SessionPayload } from '../modules/auth/auth.types.js';

export type AuthenticatedRequest = Request & {
  cookies: Record<string, string>;
  user?: SessionPayload;
};

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = req.cookies?.[env.COOKIE_NAME];
  if (!token) {
    res.status(401).json({ error: true, message: 'Authentication required' });
    return;
  }

  try {
    const decoded = jwt.verify(token, env.SESSION_SECRET) as unknown as SessionPayload;
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: true, message: 'Invalid session token' });
  }
}

export function authorize(roles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ error: true, message: 'Forbidden: insufficient privileges' });
      return;
    }
    next();
  };
}
