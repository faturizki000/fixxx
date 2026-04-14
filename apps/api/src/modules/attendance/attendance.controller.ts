import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { AttendanceService } from './attendance.service.js';
import { attendanceQuerySchema } from './attendance.schema.js';

export const attendanceRouter = Router();

attendanceRouter.get('/', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = attendanceQuerySchema.parse(req.query);
    const user = req.user;
    const userId = query.userId ?? user?.userId;
    if (!userId) {
      res.status(400).json({ error: true, message: 'User ID required' });
      return;
    }
    const attendances = await AttendanceService.listAttendance(userId, query.limit);
    res.json({ attendances });
  } catch (error) {
    next(error);
  }
});

attendanceRouter.post('/check-in', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const currentUser = req.user;
    if (!currentUser) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const attendance = await AttendanceService.checkIn(currentUser.userId);
    res.json({ attendance });
  } catch (error) {
    next(error);
  }
});

attendanceRouter.post('/check-out', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const currentUser = req.user;
    if (!currentUser) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const attendance = await AttendanceService.checkOut(currentUser.userId);
    res.json({ attendance });
  } catch (error) {
    next(error);
  }
});
