import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { validateBody } from '../../middlewares/validation.js';
import { checkInOutSchema, gateLogsQuerySchema } from './gate.schema.js';
import { GateService } from './gate.service.js';
import { subscribeGateLogs } from '../../realtime/realtime.js';

export const gateRouter = Router();

gateRouter.post('/check-in', requireAuth, authorize(['admin', 'guard']), validateBody(checkInOutSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) throw new Error('Authentication required');
    const gateLog = await GateService.checkInOut(req.body, user.userId);
    res.json({ gateLog });
  } catch (error) {
    next(error);
  }
});

gateRouter.post('/check-out', requireAuth, authorize(['admin', 'guard']), validateBody(checkInOutSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) throw new Error('Authentication required');
    const gateLog = await GateService.checkInOut(req.body, user.userId);
    res.json({ gateLog });
  } catch (error) {
    next(error);
  }
});

gateRouter.get('/logs', requireAuth, authorize(['admin', 'guard']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = gateLogsQuerySchema.parse(req.query);
    const logs = await GateService.getGateLogs(query.userId, query.limit);
    res.json({ logs });
  } catch (error) {
    next(error);
  }
});

gateRouter.get('/stream', requireAuth, authorize(['admin', 'guard']), (req: Request, res: Response) => {
  res.writeHead(200, {
    Connection: 'keep-alive',
    'Cache-Control': 'no-cache',
    'Content-Type': 'text/event-stream',
  });

  const unsubscribe = subscribeGateLogs((event) => {
    res.write(`event: gate-log\n`);
    res.write(`data: ${JSON.stringify(event)}\n\n`);
  });

  req.on('close', () => {
    unsubscribe();
  });
});
