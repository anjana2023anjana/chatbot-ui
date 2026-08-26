import { useState } from "react";
import { SendHorizontal } from "lucide-react";

type Props = {
  onSend: (message: string) => void;
  loading: boolean;
};

function ChatInput({ onSend, loading }: Props) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim() || loading) return;
    onSend(message.trim());
    setMessage("");
  };

  return (
    <div className="border-t border-white/10 bg-slate-950/60 p-4 md:p-5">
      <div className="flex items-end gap-3 rounded-3xl border border-white/10 bg-slate-900/90 p-3 shadow-2xl">
        <textarea
          rows={1}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask about machine status, service history, maintenance, or ERP records..."
          className="min-h-[52px] max-h-40 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-500"
          disabled={loading}
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          <SendHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default ChatInput;