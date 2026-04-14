import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { validateBody } from '../../middlewares/validation.js';
import { LeaveService } from './leave.service.js';
import { leaveQuerySchema, createLeaveRequestSchema, reviewLeaveRequestSchema, leaveIdParamSchema } from './leave.schema.js';

export const leaveRouter = Router();

leaveRouter.get('/', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = leaveQuerySchema.parse(req.query);
    const currentUser = req.user;
    if (!currentUser) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const filters = {
      userId: query.userId ?? currentUser.userId,
      satuan: query.satuan,
    };    
    const requests = await LeaveService.listLeaveRequests(filters);
    res.json({ requests });
  } catch (error) {
    next(error);
  }
});

leaveRouter.post('/', requireAuth, validateBody(createLeaveRequestSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const request = await LeaveService.createLeaveRequest({
      ...req.body,
      user_id: user.userId,
      status: 'pending',
    });
    res.status(201).json({ request });
  } catch (error) {
    next(error);
  }
});

leaveRouter.patch('/:id/review', requireAuth, authorize(['admin', 'komandan']), validateBody(reviewLeaveRequestSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params = leaveIdParamSchema.parse(req.params);
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const request = await LeaveService.reviewLeaveRequest(params.id, req.body.status, user.userId);
    res.json({ request });
  } catch (error) {
    next(error);
  }
});
