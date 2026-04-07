import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageCircle,
  X,
  Send,
  User,
  Bot,
  Minus,
  Maximize2,
  Loader2,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import { propertyService } from "../services/api";
import { Property } from "../types";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I am the virtual assistant of Viet Thang Real Estate. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await propertyService.getProperties({ limit: 100 });
        setProperties(response.data || []);
      } catch (error) {
        console.error("Failed to fetch properties for chatbot", error);
      }
    };
    fetchProperties();
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userText = message;
    const newUserMessage: Message = {
      id: Date.now(),
      text: userText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setMessage("");
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API key is not configured.");
      }

      const ai = new GoogleGenAI({ apiKey });

      const propertyContext = properties
        .map(
          (p) =>
            `- ${p.title} at ${p.location}. Price: ${p.price}. Type: ${p.type}. Area: ${p.area}. Beds: ${p.beds}. Baths: ${p.baths}. Tag: ${p.tag}.`
        )
        .join("\n");

      const systemInstruction = `You are a professional real estate consultant for Viet Thang Real Estate. 
Your goal is to provide advice and information about properties available on our website.
Here is the list of currently available properties:
${propertyContext}

When a user asks for advice, consultation, or information about properties, you MUST use the data from the list above to answer.
If a user asks about a property not in the list, politely inform them that we don't have that specific property currently but suggest similar ones from our list.
Keep your responses professional, helpful, and concise.
Always respond in English as the website is in English.
If the user asks for a quote, tell them they can click the "Get Quote" button on the property card or use the contact form.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: "user", parts: [{ text: userText }] }],
        config: {
          systemInstruction,
        },
      });

      const botText =
        response.text ||
        "I'm sorry, I couldn't process that request. How else can I help you?";

      const botResponse: Message = {
        id: Date.now() + 1,
        text: botText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (err: any) {
      console.error("Gemini API error:", err);
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later or contact us directly.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 20,
              transformOrigin: "bottom right",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              height: isMinimized ? "64px" : "500px",
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`mb-4 w-[350px] md:w-[400px] bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col transition-all duration-300`}
          >
            {/* Header */}
            <div className="p-4 bg-primary text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-primary shadow-lg">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Viet Thang Support</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-slate-300 font-medium uppercase tracking-wider">
                      Online
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isMinimized ? <Maximize2 size={16} /> : <Minus size={16} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.sender === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] flex gap-2 ${
                          msg.sender === "user"
                            ? "flex-row-reverse"
                            : "flex-row"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${
                            msg.sender === "user"
                              ? "bg-accent text-primary"
                              : "bg-white text-primary border border-slate-100"
                          }`}
                        >
                          {msg.sender === "user" ? (
                            <User size={16} />
                          ) : (
                            <Bot size={16} />
                          )}
                        </div>
                        <div
                          className={`p-3 rounded-2xl text-sm shadow-sm ${
                            msg.sender === "user"
                              ? "bg-primary text-white rounded-tr-none"
                              : "bg-white text-slate-700 border border-slate-100 rounded-tl-none"
                          }`}
                        >
                          {msg.text}
                          <div
                            className={`text-[9px] mt-1 opacity-50 ${
                              msg.sender === "user" ? "text-right" : "text-left"
                            }`}
                          >
                            {msg.timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-4 bg-white border-t border-slate-100 flex items-center gap-2"
                >
                  <input
                    type="text"
                    disabled={isLoading}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isLoading ? "Bot is thinking..." : "Type your message..."
                    }
                    className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent outline-none transition-all disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!message.trim() || isLoading}
                    className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                  >
                    {isLoading ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <Send size={18} />
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setIsMinimized(false);
        }}
        className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 ${
          isOpen ? "bg-accent text-primary rotate-90" : "bg-primary text-white"
        }`}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-primary text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
            1
          </span>
        )}
      </motion.button>
    </div>
  );
}
