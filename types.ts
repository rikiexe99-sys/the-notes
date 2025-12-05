export interface Message {
  id: string;
  recipient: string;
  content: string;
  timestamp: number;
  isRead: boolean;
  isFavorite: boolean;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string; // Simulated
  avatarInitial: string;
  joinedAt: number;
}

export enum AppView {
  LANDING = 'LANDING',
  AUTH_LOGIN = 'AUTH_LOGIN',
  AUTH_SIGNUP = 'AUTH_SIGNUP',
  DASHBOARD = 'DASHBOARD',
  PROFILE = 'PROFILE',
  PUBLIC_SEND = 'PUBLIC_SEND', // Stranger sending a message
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
}