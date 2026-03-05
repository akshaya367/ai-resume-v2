"use client";

import { useState } from "react";
import { Send, Bot, Sparkles } from "lucide-react";

export default function ResumeChatAssistant() {
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        { role: 'assistant', content: 'Hi! I am your AI Resume Coach. How can I help you improve your resume today?' }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const newMessages = [...messages, { role: 'user' as const, content: input }];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages })
            });

            if (!response.ok) throw new Error('Failed to fetch response');
            const data = await response.json();

            setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
        } catch (error) {
            console.error(error);
            setMessages([...newMessages, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#1A1A1A]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)]">
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
                <div className="bg-brand/20 p-2 rounded-xl">
                    <Sparkles className="w-5 h-5 text-brand" />
                </div>
                <div>
                    <h3 className="text-white font-semibold flex items-center gap-2">
                        AI Resume Coach
                        <span className="bg-brand/20 text-brand text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider">Beta</span>
                    </h3>
                    <p className="text-xs text-neutral-400">Ask for advice & feedback</p>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans max-h-[60vh] md:max-h-full">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && (
                            <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-brand" />
                            </div>
                        )}
                        <div className={`px-4 py-3 rounded-2xl max-w-[85%] ${msg.role === 'user'
                            ? 'bg-brand text-white rounded-tr-sm'
                            : 'bg-white/10 text-neutral-200 rounded-tl-sm'
                            }`}>
                            <p className="text-sm leading-relaxed">{msg.content}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-brand" />
                        </div>
                        <div className="px-5 py-4 rounded-2xl bg-white/10 rounded-tl-sm flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white/5 border-t border-white/10">
                <form onSubmit={sendMessage} className="relative flex items-center">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask for resume advice..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand/50 placeholder:text-neutral-500"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="absolute right-2 p-2 bg-brand text-white rounded-lg hover:bg-brand-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
