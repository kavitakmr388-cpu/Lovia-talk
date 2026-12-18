import React, { useEffect, useRef, useState } from 'react';
import { Bot, RotateCcw, Send } from 'lucide-react';
import type { ChatMessage, CompanionTone } from '../types';

interface CompanionPageProps {
  initialPrompt?: string;
  onConsumeInitialPrompt?: () => void;
}

const TONE_OPTIONS: Array<{ id: CompanionTone; label: string; desc: string }> = [
  { id: 'reflective', label: 'Reflective', desc: 'Gentle, calm emotional clarity' },
  { id: 'candid', label: 'Candid', desc: 'Honest, grounded perspective' },
  { id: 'romantic', label: 'Poetic', desc: 'Warm, thoughtful nuance' },
  { id: 'scientific', label: 'Bonding Science', desc: 'Hormones & attraction psychology' },
];

const STARTER_PROMPTS = [
  'I have feelings I cannot share aloud with anyone in my life right now.',
  'Why do eye contact and unhurried conversation create such strong chemistry?',
  'Help me put a non-explicit personal wish into words respectfully.',
  'How do I build natural confidence when meeting someone I admire?',
];

export const CompanionPage: React.FC<CompanionPageProps> = ({
  initialPrompt,
  onConsumeInitialPrompt,
}) => {
  const [tone, setTone] = useState<CompanionTone>('reflective');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hello — I'm Aria, your clearly identified AI Companion inside DESIRE SPACE. Everything we talk about here stays private for this session and isn't saved to a public profile. What has been sitting quietly on your mind tonight?",
      timestamp: 'Now',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [avatarFailed, setAvatarFailed] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt) {
      setInput(initialPrompt);
      onConsumeInitialPrompt?.();
    }
  }, [initialPrompt, onConsumeInitialPrompt]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textToSend?: string) => {
    const cleanText = (textToSend ?? input).trim();
    if (!cleanText || loading) return;

    setError('');
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/companion/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleanText,
          tone,
          history: messages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to reach AI Companion.');
      }

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setLoading(false);
    }
  };

  const resetThread = () => {
    setError('');
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: "Fresh page started. I'm Aria, your AI Companion. Whenever you're ready, share what's on your mind.",
        timestamp: 'Now',
      },
    ]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 space-y-6">
      {/* Transparent AI Identity Header */}
      <div className="rounded-2xl bg-[#110F18] border border-purple-400/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border border-purple-400/30 bg-[#1B132B] shrink-0 flex items-center justify-center">
            {!avatarFailed ? (
              <img
                src="/src/assets/images/companion_aura_1797583239836.jpg"
                alt="Aria AI Companion emblem"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <Bot className="w-6 h-6 text-purple-300" />
            )}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Aria — AI Companion
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#A19EB3]">
              Clearly identified AI conversational companion · Ephemeral session · 18+ non-explicit support
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetThread}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl border border-white/10 hover:border-purple-400/30 text-xs font-medium text-[#C4BFD6] hover:text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>New Thread</span>
        </button>
      </div>

      {/* Tone Selector */}
      <div className="flex flex-wrap items-center gap-2">
        {TONE_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTone(opt.id)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              tone === opt.id
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-[#110F18] border-white/[0.08] text-[#A19EB3] hover:text-white'
            }`}
            title={opt.desc}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Chat Viewport */}
      <div className="rounded-3xl bg-[#0D0B14] border border-white/[0.08] flex flex-col min-h-[420px] max-h-[62vh]">
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div className="text-[11px] text-[#7D7991] mb-1 px-1">
                {msg.role === 'user' ? 'You' : 'Aria (AI Companion)'} · {msg.timestamp}
              </div>
              <div
                className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white rounded-br-sm'
                    : 'bg-[#171422] border border-white/[0.08] text-[#E6E2F5] rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex flex-col items-start">
              <div className="text-[11px] text-[#7D7991] mb-1 px-1">Aria (AI Companion)</div>
              <div className="rounded-2xl rounded-bl-sm bg-[#171422] border border-white/[0.08] px-4 py-3 text-sm text-purple-200">
                Reflecting on your words...
              </div>
            </div>
          )}
        </div>

        {/* Starter Prompts when fresh */}
        {messages.length === 1 && (
          <div className="px-4 sm:px-6 pb-3 flex flex-wrap gap-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="text-left text-xs px-3.5 py-2 rounded-xl bg-[#151220] hover:bg-[#1E192E] border border-white/[0.07] text-[#C4BFD6] hover:text-white transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mx-4 sm:mx-6 mb-3 rounded-xl bg-red-950/60 border border-red-400/30 px-4 py-2.5 text-xs text-red-200"
          >
            {error}
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-3 sm:p-4 border-t border-white/[0.08] flex items-end gap-2.5"
        >
          <textarea
            rows={1}
            maxLength={2000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Share a thought or ask Aria a question..."
            aria-label="Message AI Companion"
            className="flex-1 min-h-[46px] max-h-32 px-4 py-3 rounded-xl bg-[#151220] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white placeholder:text-[#7D7991] resize-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="min-h-[46px] min-w-[46px] px-4 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white inline-flex items-center justify-center transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
