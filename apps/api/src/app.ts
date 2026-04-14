import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { authRouter } from './modules/auth/auth.controller.js';
import { usersRouter } from './modules/users/users.controller.js';
import { gateRouter } from './modules/gate/gate.controller.js';
import { battalionRouter } from './modules/battalion/battalion.controller.js';
import { rolesRouter } from './modules/roles/roles.controller.js';
import { activityRouter } from './modules/activity/activity.controller.js';
import { announcementsRouter } from './modules/announcements/announcements.controller.js';
import { tasksRouter } from './modules/tasks/tasks.controller.js';
import { attendanceRouter } from './modules/attendance/attendance.controller.js';
import { messagesRouter } from './modules/messages/messages.controller.js';
import { leaveRouter } from './modules/leave/leave.controller.js';
import { errorHandler } from './middlewares/errorHandler.js';

export const app = express();

app.use(cors({
  origin: env.FRONTEND_ORIGIN,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/gate', gateRouter);
app.use('/api/battalions', battalionRouter);
app.use('/api/roles', rolesRouter);
app.use('/api/activity', activityRouter);
app.use('/api/announcements', announcementsRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/attendance', attendanceRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/leave', leaveRouter);

app.use(errorHandler);
