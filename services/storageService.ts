import { Message, UserProfile } from '../types';

const STORAGE_KEYS = {
  USERS: 'gn_users_v3',
  MESSAGES: 'gn_messages_v3',
  SESSION: 'gn_session_v3'
};

// Helpers
const getStored = <T>(key: string, defaultVal: T): T => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : defaultVal;
};

const setStored = (key: string, val: any) => {
  localStorage.setItem(key, JSON.stringify(val));
};

// --- AUTH SERVICE ---

export const loginUser = async (emailOrUsername: string): Promise<UserProfile> => {
  await new Promise(r => setTimeout(r, 800)); // Simulate network
  const users = getStored<UserProfile[]>(STORAGE_KEYS.USERS, []);
  
  const user = users.find(u => u.email === emailOrUsername || u.username === emailOrUsername);
  if (!user) throw new Error("Account not found.");
  
  setStored(STORAGE_KEYS.SESSION, user);
  return user;
};

export const registerUser = async (username: string, email: string): Promise<UserProfile> => {
  await new Promise(r => setTimeout(r, 1000));
  const users = getStored<UserProfile[]>(STORAGE_KEYS.USERS, []);
  
  if (users.find(u => u.username === username)) throw new Error("Username taken.");
  
  const newUser: UserProfile = {
    id: Date.now().toString(),
    username,
    email,
    avatarInitial: username.charAt(0).toUpperCase(),
    joinedAt: Date.now()
  };
  
  users.push(newUser);
  setStored(STORAGE_KEYS.USERS, users);
  setStored(STORAGE_KEYS.SESSION, newUser);
  return newUser;
};

export const logoutUser = () => {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
};

export const getSession = (): UserProfile | null => {
  return getStored<UserProfile | null>(STORAGE_KEYS.SESSION, null);
};

// --- MESSAGE SERVICE ---

export const sendMessage = async (recipientUsername: string, content: string): Promise<void> => {
  await new Promise(r => setTimeout(r, 600));
  const messages = getStored<Message[]>(STORAGE_KEYS.MESSAGES, []);
  
  const newMessage: Message = {
    id: Date.now().toString() + Math.random().toString(),
    recipient: recipientUsername,
    content,
    timestamp: Date.now(),
    isRead: false,
    isFavorite: false
  };
  
  messages.push(newMessage);
  setStored(STORAGE_KEYS.MESSAGES, messages);
};

export const getMessagesForUser = (username: string): Message[] => {
  const messages = getStored<Message[]>(STORAGE_KEYS.MESSAGES, []);
  return messages
    .filter(m => m.recipient === username)
    .sort((a, b) => b.timestamp - a.timestamp);
};

export const markAsRead = (msgId: string) => {
  const messages = getStored<Message[]>(STORAGE_KEYS.MESSAGES, []);
  const updated = messages.map(m => m.id === msgId ? { ...m, isRead: true } : m);
  setStored(STORAGE_KEYS.MESSAGES, updated);
};

export const deleteMessage = (msgId: string) => {
  const messages = getStored<Message[]>(STORAGE_KEYS.MESSAGES, []);
  const updated = messages.filter(m => m.id !== msgId);
  setStored(STORAGE_KEYS.MESSAGES, updated);
};