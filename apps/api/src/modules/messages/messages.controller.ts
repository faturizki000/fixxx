import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { validateBody } from '../../middlewares/validation.js';
import { MessagesService } from './messages.service.js';
import { messageQuerySchema, sendMessageSchema, messageIdParamSchema } from './messages.schema.js';

export const messagesRouter = Router();

messagesRouter.get('/', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = messageQuerySchema.parse(req.query);
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const inbox = await MessagesService.listInbox(user.userId);
    const sent = await MessagesService.listSent(user.userId);
    res.json({ inbox, sent, unreadCount: inbox.filter((msg) => !msg.is_read).length });
  } catch (error) {
    next(error);
  }
});

messagesRouter.post('/', requireAuth, validateBody(sendMessageSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: true, message: 'Authentication required' });
      return;
    }
    const message = await MessagesService.sendMessage(user.userId, req.body);
    res.status(201).json({ message });
  } catch (error) {
    next(error);
  }
});

messagesRouter.patch('/:id/read', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params = messageIdParamSchema.parse(req.params);
    await MessagesService.markAsRead(params.id);
    res.json({ message: 'Message marked as read' });
  } catch (error) {
    next(error);
  }
});
