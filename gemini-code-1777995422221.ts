"use client";
import { useState, useRef, useEffect } from "react";

export function Chat() {
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // التمرير لأسفل تلقائياً عند وصول رسالة جديدة
  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: input }),
      });
      
      const data = await res.json();
      if (data.reply) {
        setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: "عذراً، حدث خطأ. تأكد من إعداد API Key بشكل صحيح." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-5xl mx-auto bg-black text-white shadow-2xl">
      {/* رأس الصفحة */}
      <div className="p-4 border-b border-white/10 bg-gray-900 text-center">
        <h1 className="text-xl font-bold text-blue-400">Godot 4 Expert AI</h1>
      </div>

      {/* منطقة الرسائل */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-10">اسألني أي شيء عن تطوير الألعاب في Godot 4!</div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              msg.role === 'user' ? 'bg-blue-600 rounded-tr-none' : 'bg-gray-800 rounded-tl-none border border-white/5'
            }`}>
              <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && <div className="text-blue-400 animate-pulse text-sm">جاري التفكير...</div>}
      </div>

      {/* مدخل النص */}
      <div className="p-4 bg-gray-900 border-t border-white/10">
        <div className="flex gap-2 max-w-4xl mx-auto">
          <input 
            className="flex-1 bg-black border border-white/20 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="اكتب سؤالك هنا..."
          />
          <button 
            onClick={sendMessage} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-6 py-3 rounded-xl font-bold transition-colors"
          >
            إرسال
          </button>
        </div>
      </div>
    </div>
  );
}