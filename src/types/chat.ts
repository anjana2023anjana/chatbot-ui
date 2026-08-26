// src/types/chat.ts

// Role type
export type MessageRole = "user" | "assistant" | "system";

// Message structure
export interface Message {
  role: MessageRole;
  content: string;
}

// Chat message type (alias for Message, or could be extended)
export type ChatMessage = Message;

// API response
export interface ChatApiResponse {
  answer?: string;
  response?: string;
  message?: string;

  data?: {
    answer?: string;
    response?: string;
    message?: string;
    history?: Message[];
    chat_history?: Message[];
    messages?: Message[];
  };

  history?: Message[];
  chat_history?: Message[];
  messages?: Message[];
}