import { Router, type Request, type Response, type NextFunction } from 'express';
import { AuthService } from './auth.service.js';
import { loginSchema } from './auth.schema.js';
import { validateBody } from '../../middlewares/validation.js';
import { authRateLimiter } from '../../middlewares/rateLimiter.js';
import { requireAuth } from '../../middlewares/auth.js';
import { env } from '../../config/env.js';

export const authRouter = Router();

function setAuthCookie(res: Response, token: string): void {
  res.cookie(env.COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: 'lax',
    maxAge: 2 * 60 * 60 * 1000,
  });
}

function clearAuthCookie(res: Response): void {
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: 'lax',
  });
}

authRouter.post('/login', authRateLimiter, validateBody(loginSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nrp, password } = req.body;
    const user = await AuthService.login(nrp, password);
    const token = AuthService.createSessionToken(user);
    setAuthCookie(res, token);
    res.json({ user });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/logout', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Session missing' });
      return;
    }

    await AuthService.logout(user.userId);
    clearAuthCookie(res);
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
});

authRouter.get('/session', requireAuth, (req: Request, res: Response) => {
  const user = req.user;
  res.json({ user });
});
