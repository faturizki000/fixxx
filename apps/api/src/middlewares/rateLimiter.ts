import rateLimit from 'express-rate-limit';

export const authRateLimiter = rateLimit({
  windowMs: 60_000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: true, message: 'Too many authentication attempts. Please try again later.' },
});
