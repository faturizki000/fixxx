import type { SessionPayload } from '../modules/auth/auth.types.js';

declare module 'express-serve-static-core' {
  interface Request {
    user?: SessionPayload;
  }
}
