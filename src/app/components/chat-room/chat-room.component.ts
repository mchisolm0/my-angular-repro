import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatRoomUsersComponent } from './chat-room-users/chat-room-users.component';
import { User, ChatMessage } from './chat-room.types';

@Component({
  selector: 'app-chat-room',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatRoomUsersComponent],
  templateUrl: './chat-room.component.html',
  styleUrl: './chat-room.component.css'
})
export class ChatRoomComponent {
  @Input() roomName: string = 'General Chat';
  @Input() roomId: string = '';
  @Input() currentUserId: string | null = null;

  users: User[] = [
    { id: '1', name: 'Alice', status: 'online' },
    { id: '2', name: 'Bob', status: 'offline' },
    { id: '3', name: 'Charlie', status: 'online' }
  ];

  messages: ChatMessage[] = [];
  newMessage: string = '';

  sendMessage(): void {
    if (this.newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        userId: this.currentUserId || 'anonymous',
        content: this.newMessage,
        timestamp: new Date()
      };
      this.messages.push(message);
      this.newMessage = '';
    }
  }

  onUserClick(user: User): void {
    console.log('User clicked:', user);
  }
}
