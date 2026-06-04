"use client";

import { useState, useRef, useEffect } from "react";
import { X, MessageSquare, Send, Bot } from "lucide-react";

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

const INITIAL_MESSAGE: Message = {
  id: 1,
  role: "assistant",
  text: "Welcome to Apex Academy. I'm the digital admissions counselor. How can I assist you with our programs today?",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    const newUserMsg: Message = { id: Date.now(), role: "user", text: userText };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue("");
    setIsTyping(true);

    // Mock AI Response Logic
    setTimeout(() => {
      let botResponse = "I am a demo AI assistant for Apex Academy. In a live environment, I would answer this intelligently using our institute's database. Would you like to connect with our human admissions team?";
      
      const lower = userText.toLowerCase();
      if (lower.includes("fee") || lower.includes("price") || lower.includes("cost")) {
        botResponse = "Our fee structures reflect the uncompromising quality of our small batches. For example, our 2-Year JEE Advanced program is ₹1,20,000/year. Would you like a detailed payment schedule?";
      } else if (lower.includes("faculty") || lower.includes("teacher")) {
        botResponse = "Our faculty comprises veterans from IITs and top medical colleges. They focus on the architecture of problem-solving rather than rote memorization. Can I help you book a meeting with one of our lead professors?";
      } else if (lower.includes("location") || lower.includes("address") || lower.includes("where")) {
        botResponse = "We are located at 2nd Floor, Sudarshan Complex, Karve Road, Kothrud, Pune - 411038. Would you like me to share a map link?";
      } else if (lower.includes("batch") || lower.includes("size")) {
        botResponse = "We maintain a strict maximum of 30 students per batch. We reject the crowded hall model to ensure every student receives absolute focus.";
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 flex items-center justify-center w-14 h-14 bg-primary text-base-white rounded-full shadow-[0_4px_20px_rgba(10,17,40,0.3)] transition-all duration-300 hover:scale-110 focus:outline-none ${isOpen ? "opacity-0 pointer-events-none scale-75" : "opacity-100 scale-100"}`}
        aria-label="Open AI Assistant"
      >
        <MessageSquare size={24} strokeWidth={1.5} />
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-8 right-8 z-50 w-[350px] sm:w-[400px] h-[600px] max-h-[80vh] bg-base-white border border-border flex flex-col shadow-2xl transition-all duration-500 origin-bottom-right ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-10 pointer-events-none"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-primary text-base-white">
          <div className="flex items-center gap-3">
            <Bot size={20} className="text-accent" />
            <div>
              <h3 className="italic-display text-xl leading-none">AI Counselor</h3>
              <p className="text-[9px] font-bold uppercase tracking-widest text-base-white/60 mt-1">Apex Academy</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-base-white/60 hover:text-base-white transition-colors">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div 
                className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                  msg.role === "user" 
                    ? "bg-primary text-base-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-sm" 
                    : "bg-base-grey/50 text-text-main border border-border rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-base-grey/50 border border-border p-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-sm flex gap-1 items-center h-10">
                <span className="w-1.5 h-1.5 bg-text-soft rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-1.5 h-1.5 bg-text-soft rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-1.5 h-1.5 bg-text-soft rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-base-white border-t border-border">
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about courses, fees, or faculty..."
              className="w-full bg-base-grey/30 border border-border py-3 pl-4 pr-12 text-sm text-primary focus:outline-none focus:border-primary transition-colors rounded-none font-light"
            />
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="absolute right-2 p-2 text-primary hover:text-accent disabled:opacity-30 transition-colors"
            >
              <Send size={18} strokeWidth={1.5} />
            </button>
          </div>
          <div className="text-center mt-3">
            <span className="text-[9px] font-bold uppercase tracking-widest text-text-soft">
              AI Demo Mode Active
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
