import axios from "axios";
import type { ChatApiResponse, ChatMessage } from "../types/chat";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface SendChatResult {
  answer: string;
  history: ChatMessage[];
  raw: ChatApiResponse;
}

export const sendChatMessage = async (
  message: string
): Promise<SendChatResult> => {
  const response = await api.post<ChatApiResponse>("/chat/", {
    question: message,
  });

  const data = response.data;

  const answer =
    data.answer ||
    data.response ||
    data.message ||
    data.data?.answer ||
    data.data?.response ||
    data.data?.message ||
    "No response from server.";

  const history =
    data.history ||
    data.chat_history ||
    data.messages ||
    data.data?.history ||
    data.data?.chat_history ||
    data.data?.messages ||
    [];

  return {
    answer,
    history,
    raw: data,
  };
};