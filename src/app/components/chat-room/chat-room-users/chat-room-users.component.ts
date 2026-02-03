import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../chat-room.types';

@Component({
  selector: 'app-chat-room-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chat-room-users.component.html',
  styleUrl: './chat-room-users.component.css'
})
export class ChatRoomUsersComponent {
  @Input() users: User[] = [];
  @Input() currentUserId: string | null = null;

  get onlineUsers(): User[] {
    return this.users.filter(user => user.status === 'online');
  }

  get offlineUsers(): User[] {
    return this.users.filter(user => user.status === 'offline');
  }

  trackByUserId(index: number, user: User): string {
    return user.id;
  }
}
