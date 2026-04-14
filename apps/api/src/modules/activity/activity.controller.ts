import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { ActivityService } from './activity.service.js';

export const activityRouter = Router();

activityRouter.get('/', requireAuth, authorize(['admin', 'guard', 'komandan']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = Number(req.query.limit ?? 100);
    const logs = await ActivityService.listLogs(limit);
    res.json({ logs });
  } catch (error) {
    next(error);
  }
});
