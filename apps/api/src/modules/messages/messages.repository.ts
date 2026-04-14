import { supabase } from '../../config/supabase.js';
import type { Message } from '@karyo-os/types';

export class MessagesRepository {
  static async listInbox(userId: string): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*, sender:from_user(id,nrp,name,role,battalion_id), receiver:to_user(id,nrp,name,role,battalion_id)')
      .eq('to_user', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to load inbox: ${error.message}`);
    }
    return (data as Message[]) ?? [];
  }

  static async listSent(userId: string): Promise<Message[]> {
    const { data, error } = await supabase
      .from('messages')
      .select('*, sender:from_user(id,nrp,name,role,battalion_id), receiver:to_user(id,nrp,name,role,battalion_id)')
      .eq('from_user', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to load sent messages: ${error.message}`);
    }
    return (data as Message[]) ?? [];
  }

  static async sendMessage(fromUserId: string, payload: { to_user: string; isi: string }): Promise<Message> {
    const { data, error } = await supabase
      .from('messages')
      .insert({ from_user: fromUserId, ...payload })
      .select('*, sender:from_user(id,nrp,name,role,battalion_id), receiver:to_user(id,nrp,name,role,battalion_id)')
      .single();

    if (error) {
      throw new Error(`Failed to send message: ${error.message}`);
    }
    return data as Message;
  }

  static async markAsRead(messageId: string): Promise<void> {
    const { error } = await supabase.from('messages').update({ is_read: true }).eq('id', messageId);
    if (error) {
      throw new Error(`Failed to mark message read: ${error.message}`);
    }
  }
}
