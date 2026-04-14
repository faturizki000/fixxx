import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { validateBody } from '../../middlewares/validation.js';
import { TasksService } from './tasks.service.js';
import { taskQuerySchema, createTaskSchema, updateTaskStatusSchema, taskIdParamSchema } from './tasks.schema.js';

export const tasksRouter = Router();

tasksRouter.get('/', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = taskQuerySchema.parse(req.query);
    const tasks = await TasksService.listTasks(query);
    res.json({ tasks });
  } catch (error) {
    next(error);
  }
});

tasksRouter.post('/', requireAuth, authorize(['komandan', 'admin']), validateBody(createTaskSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const task = await TasksService.createTask(req.body, user);
    res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
});

tasksRouter.patch('/:id/status', requireAuth, authorize(['komandan', 'admin']), validateBody(updateTaskStatusSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params = taskIdParamSchema.parse(req.params);
    const task = await TasksService.updateTaskStatus(params.id, req.body.status);
    res.json({ task });
  } catch (error) {
    next(error);
  }
});

tasksRouter.post('/:id/report', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params = taskIdParamSchema.parse(req.params);
    const { isi_laporan, file_url } = req.body as { isi_laporan: string; file_url?: string };
    if (!isi_laporan || typeof isi_laporan !== 'string') {
      res.status(400).json({ error: true, message: 'Report content is required' });
      return;
    }
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    await TasksService.submitTaskReport(params.id, user.userId, isi_laporan, file_url);
    res.status(201).json({ message: 'Task report submitted' });
  } catch (error) {
    next(error);
  }
});
