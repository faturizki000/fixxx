import { supabase } from '../../config/supabase.js';
import type { Task } from '@karyo-os/types';

export class TasksRepository {
  static async listTasks(filters: Record<string, string | undefined>): Promise<Task[]> {
    let query = supabase
      .from('tasks')
      .select('*, assignee:assigned_to(id,nrp,name,role,battalion_id), assigner:assigned_by(id,nrp,name,role,battalion_id)')
      .order('created_at', { ascending: false });

    if (filters.assignedTo) query = query.eq('assigned_to', filters.assignedTo);
    if (filters.assignedBy) query = query.eq('assigned_by', filters.assignedBy);
    if (filters.status) query = query.eq('status', filters.status);
    if (filters.satuan) query = query.eq('satuan', filters.satuan);

    const { data, error } = await query;
    if (error) {
      throw new Error(`Failed to list tasks: ${error.message}`);
    }
    return (data as Task[]) ?? [];
  }

  static async createTask(payload: Omit<Task, 'id' | 'created_at' | 'updated_at' | 'assignee' | 'assigner'>): Promise<Task> {
    const { data, error } = await supabase
      .from('tasks')
      .insert(payload)
      .select('*, assignee:assigned_to(id,nrp,name,role,battalion_id), assigner:assigned_by(id,nrp,name,role,battalion_id)')
      .single();

    if (error) {
      throw new Error(`Failed to create task: ${error.message}`);
    }
    return data as Task;
  }

  static async updateTaskStatus(id: string, status: Task['status']): Promise<Task> {
    const { data, error } = await supabase
      .from('tasks')
      .update({ status })
      .eq('id', id)
      .select('*, assignee:assigned_to(id,nrp,name,role,battalion_id), assigner:assigned_by(id,nrp,name,role,battalion_id)')
      .single();

    if (error) {
      throw new Error(`Failed to update task status: ${error.message}`);
    }
    return data as Task;
  }

  static async createTaskReport(taskId: string, userId: string, isi_laporan: string, file_url?: string): Promise<void> {
    const { error } = await supabase.from('task_reports').insert({
      task_id: taskId,
      user_id: userId,
      isi_laporan,
      file_url,
    });
    if (error) {
      throw new Error(`Failed to submit task report: ${error.message}`);
    }
  }
}
