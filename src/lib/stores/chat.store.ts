import { create } from 'zustand';

export type Message = {
  id: string;
  type: 'user' | 'bot';
  text?: string;
  content?: any;
  timestamp: Date;
};

interface ChatState {
  messages: Message[];
  addUserMessage: (text: string) => void;
  addBotMessage: (content: any) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  addUserMessage: (text) =>
    set((s) => ({
      messages: [...s.messages, { id: (crypto as any).randomUUID(), type: 'user', text, timestamp: new Date() }],
    })),
  addBotMessage: (content) =>
    set((s) => ({
      messages: [...s.messages, { id: (crypto as any).randomUUID(), type: 'bot', content, timestamp: new Date() }],
    })),
  clearMessages: () => set({ messages: [] }),
}));
