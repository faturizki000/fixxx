import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { RolesService } from './roles.service.js';

export const rolesRouter = Router();

rolesRouter.get('/', requireAuth, authorize(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }

    const roles = await RolesService.listRoles(user);
    res.json({ roles });
  } catch (error) {
    next(error);
  }
});
