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
  conversationId?: string;
  messageCount?: number;
  addUserMessage: (text: string) => void;
  addBotMessage: (content: any) => void;
  setConversationId: (id?: string) => void;
  setMessageCount: (n: number) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  conversationId: undefined,
  messageCount: 0,
  addUserMessage: (text) =>
    set((s) => ({
      messages: [...s.messages, { id: (crypto as any).randomUUID(), type: 'user', text, timestamp: new Date() }],
    })),
  addBotMessage: (content) =>
    set((s) => ({
      messages: [...s.messages, { id: (crypto as any).randomUUID(), type: 'bot', content, timestamp: new Date() }],
    })),
  setConversationId: (id) => set({ conversationId: id }),
  setMessageCount: (n) => set({ messageCount: n }),
  clearMessages: () => set({ messages: [] }),
}));
