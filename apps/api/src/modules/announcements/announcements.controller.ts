import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth, authorize } from '../../middlewares/auth.js';
import { validateBody } from '../../middlewares/validation.js';
import { AnnouncementsService } from './announcements.service.js';
import { createAnnouncementSchema, updateAnnouncementSchema, announcementIdSchema } from './announcements.schema.js';

export const announcementsRouter = Router();

announcementsRouter.get('/', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const announcements = await AnnouncementsService.listAnnouncements();
    res.json({ announcements });
  } catch (error) {
    next(error);
  }
});

announcementsRouter.post(
  '/',
  requireAuth,
  authorize(['admin']),
  validateBody(createAnnouncementSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = req.user;
      if (!user) {
        res.status(401).json({ error: true, message: 'Authentication required' });
        return;
      }

      const announcement = await AnnouncementsService.createAnnouncement({
        ...req.body,
        created_by: user.userId,
      });

      res.status(201).json({ announcement });
    } catch (error) {
      next(error);
    }
  },
);

announcementsRouter.delete('/:id', requireAuth, authorize(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parseResult = announcementIdSchema.safeParse(req.params);
    if (!parseResult.success) {
      res.status(400).json({ error: true, message: 'Invalid announcement ID' });
      return;
    }

    await AnnouncementsService.deleteAnnouncement(parseResult.data.id);
    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    next(error);
  }
});

announcementsRouter.patch('/:id', requireAuth, authorize(['admin']), validateBody(updateAnnouncementSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parseResult = announcementIdSchema.safeParse(req.params);
    if (!parseResult.success) {
      res.status(400).json({ error: true, message: 'Invalid announcement ID' });
      return;
    }

    const announcement = await AnnouncementsService.updateAnnouncement(parseResult.data.id, req.body);
    res.json({ announcement });
  } catch (error) {
    next(error);
  }
});
