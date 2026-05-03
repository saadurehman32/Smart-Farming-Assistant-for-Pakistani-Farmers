import { useState, useRef, useEffect, ChangeEvent } from "react";
import { Send, Image as ImageIcon, Camera, Loader2, User, Bot, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { askKisanAI } from "../services/gemini";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  image?: string;
  timestamp: Date;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "bot",
      text: "Assalam-o-Alaikum! Main KisanAI hoon. Aapki fasal ke baray mein koi bhi sawal puchein (Gandom, Kapaas, Ganna waghera).",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input,
      image: selectedImage || undefined,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setSelectedImage(null);
    setIsLoading(true);

    // Call Gemini
    const base64Data = userMessage.image?.split(",")[1];
    const response = await askKisanAI(userMessage.text || "Picture diagnosis", base64Data);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "bot",
      text: response,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-2xl mx-auto bg-white/50 backdrop-blur-sm shadow-xl rounded-t-3xl overflow-hidden mt-2">
      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
            >
              <div className={`flex items-start gap-2 max-w-full ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === "user" ? "bg-primary text-white" : "bg-accent text-primary-dark"}`}>
                  {m.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={m.role === "user" ? "chat-bubble-sent" : "chat-bubble-received"}>
                  {m.image && (
                    <img 
                      src={m.image} 
                      alt="user upload" 
                      className="rounded-lg mb-2 max-w-full h-auto max-h-48 object-cover border border-secondary"
                    />
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{m.text}</p>
                </div>
              </div>
              <span className="text-[10px] text-gray-400 mt-1 px-10">
                {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="flex items-center gap-2 text-primary text-sm font-medium animate-pulse"
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            KisanAI soch raha hai...
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-secondary/30 pb-safe">
        {selectedImage && (
          <div className="relative inline-block mb-3">
            <img 
              src={selectedImage} 
              alt="preview" 
              className="w-20 h-20 object-cover rounded-xl border-2 border-primary ring-2 ring-accent/50"
            />
            <button 
              onClick={clearImage}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <div className="flex items-end gap-2 bg-secondary/20 p-2 rounded-2xl border border-secondary/50 focus-within:border-primary transition-colors">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 text-primary-dark hover:bg-primary/10 rounded-xl transition-colors"
            title="Suraat upload karein"
          >
            <ImageIcon size={22} />
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef}
            className="hidden" 
            accept="image/*"
            onChange={handleImageUpload}
          />

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Sawal likhein ya photo bhajein..."
            className="flex-1 bg-transparent border-none focus:ring-0 p-2 resize-none max-h-32 text-gray-800 placeholder-gray-400"
            rows={1}
          />

          <button 
            onClick={handleSend}
            disabled={(!input.trim() && !selectedImage) || isLoading}
            className={`p-2.5 rounded-xl transition-all shadow-md ${
              (!input.trim() && !selectedImage) || isLoading 
                ? "bg-gray-200 text-gray-400" 
                : "bg-primary text-white hover:bg-primary-dark active:scale-95"
            }`}
          >
            <Send size={22} />
          </button>
        </div>
        <p className="text-[10px] text-center text-gray-400 mt-2">
          Note: Mashwara dene se pehle kisi zarai mahir se lazmi rabta karein.
        </p>
      </div>
    </div>
  );
}
