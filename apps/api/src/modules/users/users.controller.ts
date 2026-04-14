import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { UsersService } from './users.service.js';

export const usersRouter = Router();

usersRouter.get('/', requireAuth, authorize(['admin', 'guard']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }

    const users = await UsersService.listUsers(user);
    res.json({ users });
  } catch (error) {
    next(error);
  }
});
