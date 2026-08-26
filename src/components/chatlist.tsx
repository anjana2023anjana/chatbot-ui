import type { ChatMessage as ChatMessageType } from "../types/chat";
import ChatMessage from "./ChatMessage";

type Props = {
  messages: ChatMessageType[];
};

const ChatList = ({ messages }: Props) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        {messages.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 bg-slate-900/40 p-10 text-center text-slate-400">
            Start asking about machines, maintenance, breakdowns, ERP records, or service history.
          </div>
        ) : (
          messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))
        )}
      </div>
    </div>
  );
};

export default ChatList;