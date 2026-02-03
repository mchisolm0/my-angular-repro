export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
  status: 'online' | 'offline' | 'away';
}

export interface ChatMessage {
  id: string;
  userId: string;
  content: string;
  timestamp: Date;
}
