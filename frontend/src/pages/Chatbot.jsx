import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Globe, IndianRupee, FileText, Cpu, Bot } from 'lucide-react';
import { Button } from '../components/ui/button';
import { askAi } from '../services/ProjectApi';

const suggestedPrompts = [
  {
    title: 'Plan a Website Project',
    prompt: 'Help me define requirements for an e-commerce website.',
    icon: Globe,
  },
  {
    title: 'Estimate Project Budget',
    prompt: 'Suggest a realistic budget for a web development project.',
    icon: IndianRupee,
  },
  {
    title: 'Improve My Project Proposal',
    prompt: 'Help me create a professional project proposal.',
    icon: FileText,
  },
  {
    title: 'Technical Guidance',
    prompt: 'Recommend a technology stack for my project.',
    icon: Cpu,
  },
];

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const data = await askAi(trimmed);
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: data.ans || 'No response received.' },
      ]);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text:
            error.response?.data?.message ||
            'Sorry, I encountered an error. Please try again.',
        },
      ]);
    }
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-4xl flex-col overflow-hidden rounded-xl border border-[#D8D2C5] bg-[#FAF8F3]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D8D2C5] bg-[#F7F4ED] px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#526B56] text-[#F7F4ED]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h1 className="font-serif-display text-lg text-[#252820]">
              Freelancer’s Hub AI
            </h1>
            <p className="text-xs text-[#8C887F]">
              Your intelligent project and collaboration assistant
            </p>
          </div>
        </div>

        <span className="rounded-md border border-[#D8D2C5] bg-[#EAE4D8] px-2.5 py-1 text-xs font-semibold text-[#252820]">
          AI Assistant
        </span>
      </div>

      {/* Main Chat / Welcome Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        {messages.length === 0 ? (
          <div className="animate-fade-up mx-auto flex h-full max-w-2xl flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D8D2C5] bg-[#EAE4D8] text-[#526B56]">
              <Bot className="h-6 w-6" />
            </div>
            <h2 className="font-serif-display text-3xl text-[#252820]">
              How can I help you today?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#8C887F]">
              Get help with project planning, budgets, development requirements, and Freelancer’s Hub.
            </p>

            {/* 4 Suggested Prompt Cards */}
            <div className="mt-8 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
              {suggestedPrompts.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => sendMessage(item.prompt)}
                    className="group flex items-start gap-3 rounded-xl border border-[#D8D2C5] bg-[#F7F4ED] p-4 text-left transition-colors hover:border-[#526B56] hover:bg-[#EAE4D8]/50"
                  >
                    <div className="rounded-lg bg-[#EAE4D8] p-2 text-[#526B56]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#252820] group-hover:text-[#526B56]">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#8C887F]">
                        {item.prompt}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-4">
            {messages.map((msg, index) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={index}
                  className={`animate-fade-up flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'
                    }`}
                >
                  {!isUser && (
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#526B56] text-[#F7F4ED]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-[#526B56] text-[#F7F4ED]'
                        : 'border border-[#D8D2C5] bg-[#EAE4D8]/60 text-[#252820]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="animate-fade-in flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#526B56] text-[#F7F4ED]">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                </div>
                <div className="rounded-xl border border-[#D8D2C5] bg-[#EAE4D8]/60 px-4 py-3 text-xs text-[#8C887F]">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="border-t border-[#D8D2C5] bg-[#F7F4ED] p-4 sm:px-8">
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-3xl items-end gap-3 rounded-xl border border-[#D8D2C5] bg-white p-2 focus-within:border-[#526B56]"
        >
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about projects, budgets, or development..."
            className="max-h-36 min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-[#252820] placeholder:text-[#8C887F] focus:outline-none"
          />
          <Button
            type="submit"
            disabled={!input.trim() || loading}
            size="icon"
            className="h-10 w-10 shrink-0 rounded-lg"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <p className="mt-2 text-center text-[11px] text-[#8C887F]">
          Press Enter to send · Shift + Enter for a new line
        </p>
      </div>
    </div>
  );
};

export default Chatbot;
