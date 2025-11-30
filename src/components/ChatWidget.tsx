"use client";
import { useState, useRef, useEffect } from "react";
import { Send, X, MessageSquare, User, Bot, Sparkles } from "lucide-react";
import { chatWithAgent } from "@/services/geminiservices";

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "model",
      text: "Hi! I'm your METIC AI assistant. How can I help you optimize your brand today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    // Prepare history for API
    const history = messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    try {
      const responseText = await chatWithAgent(history, userMsg.text);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "model",
          text: responseText || "I'm having trouble connecting right now. Please try again.",
        },
      ]);
    } catch (error) {
       console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button - Red Accent */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className={`
            fixed bottom-6 right-6 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105
            ${isOpen ? 'bg-slate-900 rotate-90' : 'bg-red-600 hover:bg-red-700'} text-white
        `}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat Card */}
      {isOpen && (
        <div className="fixed bottom-[calc(5rem+1rem)] right-6 z-40 w-[90vw] sm:w-[400px] h-[600px] max-h-[80vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          
          {/* Header */}
          <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-600">
                    <Sparkles size={16} />
                </div>
                <div>
                    <h2 className="font-bold text-slate-900 text-sm">METIC Assistant</h2>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"/> Online
                    </p>
                </div>
            </div>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Beta</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                {/* Avatar */}
                <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0 border
                    ${msg.role === "user" ? "bg-slate-200 border-slate-300" : "bg-red-600 border-red-600 text-white"}
                `}>
                    {msg.role === "user" ? <User size={14} className="text-slate-600"/> : <Bot size={16} />}
                </div>

                {/* Chat Bubble */}
                <div
                  className={`
                    relative px-4 py-2.5 text-sm rounded-2xl max-w-[80%] leading-relaxed shadow-sm
                    ${msg.role === "user" 
                        ? "bg-slate-900 text-white rounded-tr-none" 
                        : "bg-white text-slate-700 border border-slate-200 rounded-tl-none"}
                  `}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shrink-0 text-white">
                    <Bot size={16} />
                 </div>
                 <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}/>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}/>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}/>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 relative"
            >
              <input
                className="flex-1 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all placeholder:text-slate-400"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors flex items-center justify-center shadow-lg shadow-red-600/20"
              >
                <Send size={18} />
              </button>
            </form>
            <div className="text-center mt-2">
                <p className="text-[10px] text-slate-400">Powered by METIC AI Model</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}