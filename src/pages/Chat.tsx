import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send as SendIcon, 
  Bot, 
  User as UserIcon, 
  Settings as SettingsIcon, 
  MoreVertical as MoreIcon, 
  Info as InfoIcon, 
  Rocket as RocketIcon, 
  Terminal as TerminalIcon, 
  MessageSquare,
  PlusCircle,
  History,
  Trash2
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/src/lib/utils";
import { sendRagMessage, Source } from "@/src/services/rag";

interface Message {
  role: "user" | "bot";
  content: string;
  timestamp: string;
  sources?: Source[];
  responseTime?: string;
}

interface Conversation {
  id: string;
  title: string;
  updatedAt: number;
}

const STORAGE_KEY_CONVS = "devjeong_convs";

export default function Chat() {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CONVS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [currentConvId, setCurrentConvId] = useState<string | null>(() => {
    return localStorage.getItem('activeConvId');
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const activeId = localStorage.getItem('activeConvId');
    if (activeId) {
      const saved = localStorage.getItem(`messages_${activeId}`);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return [];
        }
      }
    }
    return [{
      role: "bot",
      content: "안녕하세요! 정재영 개발자의 프로젝트와 기술 스택에 대해 궁금한 점이 있으신가요? 무엇이든 물어보세요.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }];
  });

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync currentConvId and messages to localStorage
  useEffect(() => {
    if (currentConvId) {
      localStorage.setItem('activeConvId', currentConvId);
      const savedMessages = localStorage.getItem(`messages_${currentConvId}`);
      if (savedMessages) {
        try {
          setMessages(JSON.parse(savedMessages));
        } catch (e) {
          console.error("Failed to parse messages", e);
        }
      }
    } else {
      localStorage.removeItem('activeConvId');
      setMessages([{
        role: "bot",
        content: "안녕하세요! 정재영 개발자의 프로젝트와 기술 스택에 대해 궁금한 점이 있으신가요? 무엇이든 물어보세요.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  }, [currentConvId]);

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CONVS, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const saveMessagesLocally = (convId: string, msgs: Message[]) => {
    localStorage.setItem(`messages_${convId}`, JSON.stringify(msgs));
  };

  const createNewConversation = (title: string) => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title,
      updatedAt: Date.now()
    };
    setConversations(prev => [newConv, ...prev]);
    return newConv.id;
  };

  const updateConversationStatus = (id: string) => {
    setConversations(prev => prev.map(c => 
      c.id === id ? { ...c, updatedAt: Date.now() } : c
    ).sort((a, b) => b.updatedAt - a.updatedAt));
  };

  const deleteConversation = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    
    setConversations(prev => {
      const updated = prev.filter(c => c.id !== id);
      return updated;
    });
    
    localStorage.removeItem(`messages_${id}`);
    
    if (currentConvId === id) {
      setCurrentConvId(null);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    let convId = currentConvId;
    let currentMessages = [...messages];

    // If it's a new conversation
    if (!convId) {
      convId = createNewConversation(input.slice(0, 30) + (input.length > 30 ? "..." : ""));
      setCurrentConvId(convId);
      currentMessages = [];
    }

    const userInput = input;
    const userMsg: Message = {
      role: "user",
      content: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...currentMessages, userMsg];
    setMessages(updatedMessages);
    saveMessagesLocally(convId, updatedMessages);
    updateConversationStatus(convId);
    
    setInput("");
    setIsLoading(true);

    const startTime = performance.now();

    try {
      const res = await sendRagMessage(userInput);
      const endTime = performance.now();
      const responseTime = ((endTime - startTime) / 1000).toFixed(2);

      const botMsg: Message = {
        role: "bot",
        content: res.answer,
        sources: res.sources,
        responseTime: `${responseTime}초`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const finalMessages = [...updatedMessages, botMsg];
      setMessages(finalMessages);
      saveMessagesLocally(convId, finalMessages);
      updateConversationStatus(convId);
    } catch (error: any) {
      console.error("RAG API Error:", error);
      const errorMessage = error instanceof Error ? error.message : "알 수 없는 에러가 발생했습니다.";
      
      const botMsg: Message = {
        role: "bot",
        content: `⚠️ **오류 발생:** ${errorMessage}\n\n서버 상태를 확인하거나 잠시 후 다시 시도해 주세요.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const finalMessages = [...updatedMessages, botMsg];
      setMessages(finalMessages);
      saveMessagesLocally(convId, finalMessages);
      updateConversationStatus(convId);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "타임캡슐보이스 프로젝트에 대해 설명해줘",
    "로아런 프로젝트에서 사용한 기술은 뭐야?",
    "블로그 프로젝트의 성능 개선 성과는?"
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-12">
      <div className="w-full h-[800px] grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Profile Sidebar */}
        <div className="hidden md:flex md:col-span-4 flex-col gap-6 bg-surface-container-low p-8 rounded-3xl border border-outline-variant">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-lg ring-4 ring-primary/10">
              <img 
                src="/profile.jpg" 
                alt="Developer Profile"
                className="w-full h-full object-cover image-render-auto"
              />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 leading-none">정재영</h3>
              <p className="font-mono text-xs font-bold text-zinc-400 mt-2 tracking-widest uppercase">AIChat Navigator</p>
            </div>
          </div>

          <div className="space-y-6 overflow-y-auto no-scrollbar max-h-[500px]">
            <div>
              <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <PlusCircle className="w-3 h-3" /> New Chat
              </h4>
              <button 
                onClick={() => setCurrentConvId(null)}
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-dashed border-outline hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <MessageSquare className="w-4 h-4 text-zinc-400 group-hover:text-primary" />
                <span className="text-xs font-bold text-zinc-600 group-hover:text-primary">새 대화 시작하기</span>
              </button>
            </div>

            {conversations.length > 0 && (
              <div>
                <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <History className="w-3 h-3" /> Previous Chats
                </h4>
                <div className="flex flex-col gap-2">
                  {conversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => setCurrentConvId(conv.id)}
                      className={cn(
                        "group flex items-center gap-3 p-3 rounded-xl text-left transition-all active:scale-95 cursor-pointer",
                        currentConvId === conv.id 
                          ? "bg-white shadow-sm border border-outline-variant text-primary" 
                          : "text-zinc-500 hover:bg-surface-container-high"
                      )}
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-bold truncate flex-1">{conv.title}</span>
                      <button
                        onClick={(e) => deleteConversation(e, conv.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 hover:text-red-500 rounded transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-auto pt-8 border-t border-outline-variant">
            <p className="text-[11px] font-medium text-zinc-400 leading-relaxed font-mono">
              PREVIOUS CONVERSATIONS ARE AUTOMATICALLY SAVED LOCALLY.
            </p>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="col-span-1 md:col-span-8 bg-surface border border-outline-variant rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col relative overflow-hidden">
          {/* Chat Header */}
          <header className="p-6 border-b border-outline-variant flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
              <h2 className="text-xl font-bold text-zinc-900 tracking-tight">AI Assistant</h2>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsMobileHistoryOpen(true)}
                className="md:hidden p-2 text-zinc-400 hover:text-primary hover:bg-zinc-100 rounded-xl transition-all"
                title="View History"
              >
                <History className="w-5 h-5" />
              </button>
              {currentConvId && (
                <button 
                  onClick={(e) => deleteConversation(e, currentConvId)}
                  className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  title="Delete this conversation"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </header>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar scroll-smooth">
            <AnimatePresence mode="popLayout">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={cn(
                    "flex gap-4 max-w-[85%]",
                    msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                    msg.role === "bot" ? "bg-primary-container text-white" : "bg-surface-container-high text-zinc-500"
                  )}>
                    {msg.role === "bot" ? <Bot className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
                  </div>
                  <div className={cn("space-y-2", msg.role === "user" ? "text-right" : "")}>
                    <div className={cn(
                      "p-5 rounded-2xl border transition-all",
                      msg.role === "bot" 
                        ? "bg-white border-outline-variant text-zinc-800 rounded-tl-none shadow-sm" 
                        : "bg-primary text-white border-primary rounded-tr-none shadow-lg shadow-primary/20"
                    )}>
                      <div className="text-sm font-medium leading-relaxed prose prose-sm max-w-none prose-headings:text-primary prose-a:text-primary">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>

                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest px-1">
                      <span>{msg.role === "bot" ? "AI Assistant" : "You"} • {msg.timestamp}</span>
                      {msg.role === "bot" && msg.responseTime && (
                        <>
                          <span>•</span>
                          <span className="text-emerald-500 flex items-center gap-0.5">
                            <RocketIcon className="w-3 h-3 animate-pulse text-emerald-500" />
                            응답 속도: {msg.responseTime}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <div className="flex gap-4 max-w-[85%]">
                <div className="w-10 h-10 rounded-full bg-primary-container text-white flex items-center justify-center animate-bounce">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="p-5 bg-white border border-outline-variant rounded-2xl rounded-tl-none shadow-sm flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Suggestions & Input Area */}
          <div className="p-6 bg-white/50 backdrop-blur-sm border-t border-outline-variant mt-auto">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(suggestion)}
                  className="whitespace-nowrap px-4 py-2 bg-white border border-outline-variant rounded-full text-[11px] font-mono font-bold text-zinc-500 hover:border-primary hover:text-primary transition-all shadow-sm active:scale-95"
                >
                  "{suggestion}"
                </button>
              ))}
            </div>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="relative flex items-center gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (e.nativeEvent.isComposing) {
                      e.stopPropagation();
                      return;
                    }
                  }
                }}
                placeholder="프로젝트에 대해 물어보세요..."
                className="flex-1 pl-6 pr-12 py-4 bg-white border border-outline-variant rounded-2xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium shadow-sm"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-3 bg-primary text-white rounded-xl hover:opacity-90 active:scale-90 transition-all disabled:opacity-50 disabled:grayscale"
              >
                <SendIcon className="w-5 h-5" />
              </button>
            </form>
            <p className="text-[10px] text-center text-zinc-400 mt-4 font-mono font-bold uppercase tracking-[0.2em] opacity-60">
              Powered by DevJeong LLM Integration
            </p>
          </div>
        </div>
      </div>

      {/* Mobile History Drawer */}
      <AnimatePresence>
        {isMobileHistoryOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileHistoryOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[80%] max-w-xs bg-white p-6 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-zinc-900">History</h3>
                <button 
                  onClick={() => setIsMobileHistoryOpen(false)}
                  className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
                >
                  <PlusCircle className="rotate-45 w-6 h-6 text-zinc-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar space-y-8">
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <PlusCircle className="w-3 h-3" /> New Chat
                  </h4>
                  <button 
                    onClick={() => {
                      setCurrentConvId(null);
                      setIsMobileHistoryOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-4 rounded-xl border border-dashed border-outline hover:border-primary hover:bg-primary/5 transition-all group"
                  >
                    <MessageSquare className="w-4 h-4 text-zinc-400 group-hover:text-primary" />
                    <span className="text-xs font-bold text-zinc-600 group-hover:text-primary">새 대화 시작하기</span>
                  </button>
                </div>

                {conversations.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <History className="w-3 h-3" /> Previous Chats
                    </h4>
                    <div className="flex flex-col gap-2">
                      {conversations.map((conv) => (
                        <div
                          key={conv.id}
                          onClick={() => {
                            setCurrentConvId(conv.id);
                            setIsMobileHistoryOpen(false);
                          }}
                          className={cn(
                            "group flex items-center gap-3 p-4 rounded-xl text-left transition-all active:scale-95 cursor-pointer",
                            currentConvId === conv.id 
                              ? "bg-primary/5 border border-primary/20 text-primary" 
                              : "text-zinc-500 hover:bg-zinc-50 border border-transparent"
                          )}
                        >
                          <MessageSquare className="w-4 h-4 shrink-0" />
                          <span className="text-xs font-bold truncate flex-1">{conv.title}</span>
                          <button
                            onClick={(e) => deleteConversation(e, conv.id)}
                            className="p-2 hover:bg-red-50 hover:text-red-500 rounded transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
