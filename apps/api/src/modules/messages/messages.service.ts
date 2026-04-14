import type { Message } from '@karyo-os/types';
import { MessagesRepository } from './messages.repository.js';

export class MessagesService {
  static async listInbox(userId: string): Promise<Message[]> {
    return MessagesRepository.listInbox(userId);
  }

  static async listSent(userId: string): Promise<Message[]> {
    return MessagesRepository.listSent(userId);
  }

  static async sendMessage(fromUserId: string, payload: { to_user: string; isi: string }): Promise<Message> {
    return MessagesRepository.sendMessage(fromUserId, payload);
  }

  static async markAsRead(messageId: string): Promise<void> {
    return MessagesRepository.markAsRead(messageId);
  }
}
