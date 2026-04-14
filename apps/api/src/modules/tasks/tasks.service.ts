import type { Task } from '@karyo-os/types';
import { TasksRepository } from './tasks.repository.js';
import type { SessionPayload } from '../auth/auth.types.js';

export class TasksService {
  static async listTasks(filters: Record<string, string | undefined>): Promise<Task[]> {
    return TasksRepository.listTasks(filters);
  }

  static async createTask(data: Omit<Task, 'id' | 'created_at' | 'updated_at' | 'assignee' | 'assigner'>, currentUser: SessionPayload): Promise<Task> {
    return TasksRepository.createTask({
      ...data,
      assigned_by: currentUser.userId,
      status: 'pending',
    });
  }

  static async updateTaskStatus(id: string, status: Task['status']): Promise<Task> {
    return TasksRepository.updateTaskStatus(id, status);
  }

  static async submitTaskReport(taskId: string, userId: string, isi_laporan: string, fileUrl?: string): Promise<void> {
    return TasksRepository.createTaskReport(taskId, userId, isi_laporan, fileUrl);
  }
}
