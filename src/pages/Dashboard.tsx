import { useState, useRef, useEffect } from "react";
import { 
  Bot, Send, Cpu, Wrench, AlertTriangle, Database, 
  Menu, X, Mic, Paperclip, Star, 
  Shield, Globe, Clock, 
  Loader2, MessageSquare, Settings,
  Search, History, Trash2, Plus, Sparkles,
  ChevronRight, LayoutGrid, Zap, BarChart3
} from "lucide-react";
import { sendChatMessage } from "../api/chatApi";
import type { Message, MessageRole } from "../types/chat";

// Type for conversation history
interface Conversation {
  id: string;
  title: string;
  preview: string;
  timestamp: Date;
  messages: Message[];
  isStarred?: boolean;
}

// Mock initial conversations
const initialConversations: Conversation[] = [
  {
    id: "1",
    title: "Machine MC-001 Details",
    preview: "Show me the specifications and maintenance history...",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    messages: [],
    isStarred: true,
  },
  {
    id: "2",
    title: "Active Maintenance Status",
    preview: "List all machines with pending maintenance...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    messages: [],
  },
  {
    id: "3",
    title: "Breakdown Analysis - CNC",
    preview: "Analyze breakdown frequency for CNC machines...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    messages: [],
    isStarred: true,
  },
  {
    id: "4",
    title: "Production Department Machines",
    preview: "List all machines in Production department...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    messages: [],
  },
  {
    id: "5",
    title: "ERP Data Sync Status",
    preview: "Check ERP integration and data sync status...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72),
    messages: [],
  },
];

function Dashboard() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant" as MessageRole,
      content: "🔥 Hello! I'm your AI Maintenance Assistant, powered by advanced analytics. I can help you with machine details, maintenance schedules, breakdown analysis, and ERP data. What would you like to explore today?",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showHistory, setShowHistory] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = searchQuery === "" || 
      conv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.preview.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (showHistory) {
      return matchesSearch;
    } else {
      return matchesSearch && conv.isStarred;
    }
  });

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const handleNewConversation = () => {
    setMessages([{
      role: "assistant" as MessageRole,
      content: "🔥 Hello! I'm your AI Maintenance Assistant, powered by advanced analytics. I can help you with machine details, maintenance schedules, breakdown analysis, and ERP data. What would you like to explore today?",
    }]);
    setActiveConversationId(null);
    setSidebarOpen(false);
  };

  const handleLoadConversation = (conversation: Conversation) => {
    if (conversation.messages.length > 0) {
      setMessages(conversation.messages);
    } else {
      setMessages([{
        role: "assistant" as MessageRole,
        content: "🔥 Welcome back! I'm your AI Maintenance Assistant. Ready to dive into maintenance insights?",
      }]);
    }
    setActiveConversationId(conversation.id);
    setSidebarOpen(false);
  };

  const saveCurrentConversation = (newMessage: Message) => {
    if (activeConversationId) {
      setConversations(prev => prev.map(conv => {
        if (conv.id === activeConversationId) {
          const updatedMessages = [...conv.messages, newMessage];
          return {
            ...conv,
            messages: updatedMessages,
            preview: newMessage.content.slice(0, 50) + (newMessage.content.length > 50 ? "..." : ""),
            timestamp: new Date(),
          };
        }
        return conv;
      }));
    } else if (messages.length > 1 || newMessage.role === "user") {
      const firstUserMessage = messages.find(m => m.role === "user")?.content || newMessage.content;
      const newConversation: Conversation = {
        id: Date.now().toString(),
        title: firstUserMessage.slice(0, 40) + (firstUserMessage.length > 40 ? "..." : ""),
        preview: newMessage.content.slice(0, 60) + (newMessage.content.length > 60 ? "..." : ""),
        timestamp: new Date(),
        messages: [...messages, newMessage],
      };
      setConversations(prev => [newConversation, ...prev]);
      setActiveConversationId(newConversation.id);
    }
  };

  const handleDeleteConversation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(prev => prev.filter(conv => conv.id !== id));
    if (activeConversationId === id) {
      handleNewConversation();
    }
  };

  const handleToggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(prev => prev.map(conv => 
      conv.id === id ? { ...conv, isStarred: !conv.isStarred } : conv
    ));
  };

  const handleSend = async () => {
    if (!inputMessage.trim() || loading) return;

    const userMessage = inputMessage.trim();
    setInputMessage("");
    const userMsgObject: Message = { role: "user" as MessageRole, content: userMessage };
    const updatedMessages = [...messages, userMsgObject];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const reply = await sendChatMessage(userMessage);
      const botMessage: Message = { role: "assistant" as MessageRole, content: reply.answer };
      setMessages([...updatedMessages, botMessage]);
      saveCurrentConversation(botMessage);
    } catch (error) {
      const errorMessage: Message = {
        role: "assistant" as MessageRole,
        content: "⚠️ Error: Unable to connect to the API. Please check your connection and try again.",
      };
      setMessages([...updatedMessages, errorMessage]);
      saveCurrentConversation(errorMessage);
      console.error("API Error:", error);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0A0F]">
      {/* Unique Gradient Orbs - Orange themed */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-orange-600/30 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-amber-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[150px]" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30' stroke='rgba(255,255,255,0.1)' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
        backgroundSize: '30px 30px'
      }} />

      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed left-4 top-4 z-50 rounded-2xl bg-[#1A1A24]/80 backdrop-blur-xl p-3 border border-white/10 lg:hidden hover:bg-[#2A2A34] transition-all duration-300 group"
      >
        {sidebarOpen ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
      </button>

      {/* Sidebar - Unique Glassmorphism with Vignette */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-96 bg-[#0F0F17]/90 backdrop-blur-2xl border-r border-white/5 transition-transform duration-500 ease-out lg:translate-x-0 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Vignette Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30 pointer-events-none" />
        
        {/* Logo Area - Orange themed */}
        <div className="relative border-b border-white/5 p-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-orange-500/20 to-amber-500/20 rounded-full blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-2.5 shadow-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Nexus<span className="text-white">AI</span>
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5 tracking-wide">Industrial Intelligence</p>
              </div>
            </div>
            <button
              onClick={handleNewConversation}
              className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 transition-all border border-white/5 group"
            >
              <Plus className="h-5 w-5 text-slate-400 group-hover:text-orange-400 transition-colors" />
            </button>
          </div>
        </div>

        {/* Search Bar - Orange accent */}
        <div className="p-5 border-b border-white/5">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-orange-400 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full rounded-xl bg-white/5 border border-white/10 pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/30 transition-all"
            />
          </div>
        </div>

        {/* Tabs - Orange themed */}
        <div className="flex gap-2 p-4 border-b border-white/5">
          <button
            onClick={() => setShowHistory(true)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
              showHistory 
                ? "bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 border border-orange-500/30 shadow-sm" 
                : "text-slate-400 hover:text-slate-300 hover:bg-white/5"
            }`}
          >
            <History className="h-4 w-4" />
            <span>History</span>
          </button>
          <button
            onClick={() => setShowHistory(false)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
              !showHistory 
                ? "bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 border border-orange-500/30 shadow-sm" 
                : "text-slate-400 hover:text-slate-300 hover:bg-white/5"
            }`}
          >
            <Star className="h-4 w-4" />
            <span>Starred</span>
          </button>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <style>
            {`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          {filteredConversations.length === 0 ? (
            <div className="text-center py-16">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full blur-xl opacity-50" />
                <MessageSquare className="relative h-20 w-20 text-slate-700 mx-auto" />
              </div>
              <p className="text-sm text-slate-400">
                {searchQuery ? "No matching conversations" : "No conversations yet"}
              </p>
              {!searchQuery && (
                <button
                  onClick={handleNewConversation}
                  className="mt-4 inline-flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300 transition-colors"
                >
                  Start a new chat
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          ) : (
            filteredConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => handleLoadConversation(conv)}
                className={`group relative p-3 rounded-xl cursor-pointer transition-all duration-300 ${
                  activeConversationId === conv.id
                    ? "bg-gradient-to-r from-orange-500/15 to-amber-500/15 border border-orange-500/30 shadow-lg shadow-orange-500/5"
                    : "hover:bg-white/5 border border-transparent hover:border-white/10"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className={`p-2 rounded-lg ${activeConversationId === conv.id ? "bg-orange-500/20" : "bg-white/5"}`}>
                      <MessageSquare className={`h-3.5 w-3.5 ${activeConversationId === conv.id ? "text-orange-400" : "text-slate-500"}`} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-white/90 truncate">
                        {conv.title}
                      </h4>
                      {conv.isStarred && (
                        <Star className="h-3 w-3 text-yellow-400 fill-yellow-400 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate mb-2">
                      {conv.preview}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-slate-600" />
                      <span className="text-xs text-slate-500">{formatTime(conv.timestamp)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => handleToggleStar(conv.id, e)}
                      className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Star className={`h-3.5 w-3.5 ${conv.isStarred ? "text-yellow-400 fill-yellow-400" : "text-slate-500"}`} />
                    </button>
                    <button
                      onClick={(e) => handleDeleteConversation(conv.id, e)}
                      className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5 text-slate-500 hover:text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-white/5 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="absolute inset-0 h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <span className="text-xs text-slate-500">AI Active • v3.1</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-600">
              <LayoutGrid className="h-3 w-3" />
              <span>Nexus Core</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex h-screen flex-col lg:pl-96">
        {/* Header - Orange themed */}
        <header className="relative border-b border-white/5 bg-[#0A0A0F]/80 backdrop-blur-xl sticky top-0 z-10">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 blur-md opacity-50" />
                <div className="relative rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 p-2">
                  <Bot className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-white/90">
                  Maintenance Command Center
                </h1>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Real-time • Industrial AI
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-full px-3 py-1.5 border border-white/10">
                <BarChart3 className="h-3.5 w-3.5 text-orange-400" />
                <span className="text-xs text-slate-300">Analytics Ready</span>
              </div>
              <button className="rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 transition-all">
                <Settings className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          </div>
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-6 py-8">
            <div className="space-y-6">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                >
                  <div
                    className={`relative max-w-[85%] rounded-2xl ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xl shadow-orange-500/20"
                        : "bg-[#1A1A24]/80 text-slate-200 border border-white/10 backdrop-blur-sm"
                    }`}
                  >
                    <div className="px-5 py-3.5">
                      <div className="flex items-start gap-3">
                        {msg.role !== "user" && (
                          <div className="mt-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 p-1 shadow-lg">
                            <Zap className="h-3 w-3 text-white" />
                          </div>
                        )}
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                    {msg.role !== "user" && (
                      <div className="absolute -bottom-2 left-5 h-3 w-3 rotate-45 border-b border-l border-white/10 bg-[#1A1A24]" />
                    )}
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start animate-in fade-in duration-300">
                  <div className="relative rounded-2xl bg-[#1A1A24] px-5 py-3.5 border border-white/10 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 p-1.5">
                        <Zap className="h-3 w-3 text-white" />
                      </div>
                      <div className="flex gap-1.5">
                        <div className="h-2 w-2 animate-bounce rounded-full bg-orange-400" />
                        <div className="h-2 w-2 animate-bounce rounded-full bg-amber-400 delay-100" />
                        <div className="h-2 w-2 animate-bounce rounded-full bg-orange-400 delay-200" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 left-5 h-3 w-3 rotate-45 border-b border-l border-white/10 bg-[#1A1A24]" />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>

        {/* Input Area - Orange themed */}
        <div className="relative border-t border-white/5 bg-[#0A0A0F]/90 backdrop-blur-xl">
          <div className="mx-auto max-w-4xl px-6 py-5">
            <div className="flex gap-3">
              <div className="relative flex-1 group">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about machine status, maintenance schedules, or ERP insights..."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 pr-28 text-sm text-white placeholder:text-slate-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                  disabled={loading}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                  <button className="rounded-lg p-2 text-slate-500 hover:text-orange-400 hover:bg-white/10 transition-all">
                    <Mic className="h-4 w-4" />
                  </button>
                  <button className="rounded-lg p-2 text-slate-500 hover:text-orange-400 hover:bg-white/10 transition-all">
                    <Paperclip className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <button
                onClick={handleSend}
                disabled={!inputMessage.trim() || loading}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 px-8 text-white transition-all hover:shadow-lg hover:shadow-orange-500/30 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
            
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-center">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Shield className="h-3 w-3" />
                <span>AI responses verified</span>
              </div>
              <div className="hidden sm:block w-px h-3 bg-white/10" />
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Globe className="h-3 w-3" />
                <span>ERP Integrated</span>
              </div>
              <div className="hidden sm:block w-px h-3 bg-white/10" />
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Cpu className="h-3 w-3" />
                <span>Predictive Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;