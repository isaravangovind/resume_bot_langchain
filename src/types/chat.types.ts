export type Message = {
  id: string;
  type: 'user' | 'bot';
  text?: string;
  content?: any;
  timestamp: Date;
};
