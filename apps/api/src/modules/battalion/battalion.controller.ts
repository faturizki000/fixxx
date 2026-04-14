import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { BattalionService } from './battalion.service.js';

export const battalionRouter = Router();

battalionRouter.get('/', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }

    const battalions = await BattalionService.listBattalions(user);
    res.json({ battalions });
  } catch (error) {
    next(error);
  }
});
