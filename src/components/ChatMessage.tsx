import type { ChatMessage as ChatMessageType } from "../types/chat";

type Props = {
  message: ChatMessageType;
};

const ChatMessage = ({ message }: Props) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-md ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-slate-800 text-slate-100 border border-white/10"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
    </div>
  );
};

export default ChatMessage;