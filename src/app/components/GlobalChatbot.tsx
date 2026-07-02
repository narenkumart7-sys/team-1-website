import { useState } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clsx } from "clsx";

export function GlobalChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, sender: "bot", text: "Hi! I'm Argus, your AI assistant. How can I help you today?" }
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    const userMsg = message;
    
    setMessages(prev => [...prev, { id: Date.now(), sender: "user", text: userMsg }]);
    setMessage("");

    setTimeout(() => {
      let reply = "I can help you navigate the app! Try asking about submitting a doubt, your class notes, or fee payments.";
      const lowerMsg = userMsg.toLowerCase();
      
      if (lowerMsg.includes("fee") || lowerMsg.includes("pay")) {
        reply = "You can view and pay your fees by clicking the 'Fees' tab in the navigation menu.";
      } else if (lowerMsg.includes("submit") || lowerMsg.includes("doubt")) {
        reply = "Use the 'Scan & Submit' feature to snap a photo of your doubts. I will instantly analyze it for you!";
      } else if (lowerMsg.includes("note") || lowerMsg.includes("lesson")) {
        reply = "Your 'Class Notes' section has all your presentations and lessons ready to continue exactly where you left off.";
      }

      setMessages(prev => [...prev, { id: Date.now(), sender: "bot", text: reply }]);
    }, 800);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={clsx(
          "fixed bottom-20 md:bottom-8 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center justify-center z-50 transition-transform hover:scale-110",
          isOpen && "hidden"
        )}
      >
        <Bot size={28} />
      </button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 md:bottom-24 right-4 md:right-8 w-80 md:w-96 h-[450px] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="h-14 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <span className="font-semibold text-zinc-100">Ask Argus</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black">
              {messages.map(msg => (
                <div key={msg.id} className={clsx(
                  "flex flex-col max-w-[85%]",
                  msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                )}>
                  <div className={clsx(
                    "p-3 rounded-2xl text-sm shadow-sm",
                    msg.sender === "user" 
                      ? "bg-purple-600 text-white rounded-br-none" 
                      : "bg-zinc-800 text-zinc-200 rounded-bl-none"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-zinc-800 bg-zinc-900">
              <div className="flex items-center gap-2 bg-zinc-950 rounded-xl p-1.5 border border-zinc-800">
                <input 
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-white px-2 placeholder:text-zinc-500"
                />
                <button 
                  onClick={handleSend}
                  disabled={!message.trim()}
                  className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-500 transition-colors"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}