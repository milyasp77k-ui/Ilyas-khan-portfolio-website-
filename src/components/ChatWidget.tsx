'use client';

import { useState, useEffect, useRef } from 'react';
import { FaPaperPlane, FaXmark, FaTrashCan } from 'react-icons/fa6';
import gsap from 'gsap';
import Image from 'next/image';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hey there! 👋 Got a project in mind? I'd love to hear about it.",
      sender: 'bot',
      time: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // ── CHANGE YOUR PHOTO HERE ───────────────────────────────────────────
  const avatarUrl = "/chatbot-pic.png";
  // ─────────────────────────────────────────────────────────────────────

  const windowRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Show tooltip after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (isOpen && 
          windowRef.current && !windowRef.current.contains(target) && 
          toggleRef.current && !toggleRef.current.contains(target)) {
        toggleChat();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const toggleChat = () => {
    if (!isOpen) {
      setIsOpen(true);
      setShowTooltip(false);
      gsap.fromTo(windowRef.current,
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    } else {
      gsap.to(windowRef.current, {
        opacity: 0,
        scale: 0.8,
        y: 20,
        duration: 0.3,
        onComplete: () => setIsOpen(false)
      });
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "Hey there! 👋 Got a project in mind? I'd love to hear about it.",
        sender: 'bot',
        time: 'Just now'
      }
    ]);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMsg: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');

    // Simulate bot reply
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const replies = [
          "Thanks for reaching out! I'll get back to you within 24 hours. 🙏",
          "That sounds like an interesting project. I'd love to discuss it further!",
          "Got your message! Feel free to leave your email so I can follow up. 💌",
          "Appreciate the message! I'm usually online and will reply shortly."
        ];
        const botReply: Message = {
          id: Date.now() + 1,
          text: replies[Math.floor(Math.random() * replies.length)],
          sender: 'bot',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botReply]);
      }, 2000);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-[100] font-sans">
      {/* Tooltip */}
      {showTooltip && !isOpen && (
        <div className="absolute bottom-16 right-0 mb-4 whitespace-nowrap rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-lg animate-bounce">
          Chat with me ✦
          <div className="absolute bottom-[-6px] right-6 h-3 w-3 rotate-45 bg-violet-600" />
        </div>
      )}

      {/* Toggle Button */}
      <button
        ref={toggleRef}
        onClick={toggleChat}
        className="group relative h-16 w-16 overflow-hidden rounded-full border-2 border-white/10 bg-slate-900 shadow-2xl transition-transform hover:scale-110 active:scale-95"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative h-full w-full flex items-center justify-center">
          <Image 
            src={avatarUrl} 
            alt="Avatar" 
            width={192} // 3x density for 64px container
            height={192}
            className="object-cover rounded-full h-full w-full"
            priority
            quality={100}
          />
        </div>
        <div className="chat-pulse-dot absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-emerald-500" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          ref={windowRef}
          className="absolute bottom-20 right-0 w-[320px] sm:w-[360px] flex flex-col rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 bg-white/5 p-4 border-b border-white/5">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-violet-500/30 bg-violet-500/10 flex items-center justify-center">
              <Image 
                src={avatarUrl} 
                alt="Small Avatar" 
                width={120} // 3x density for 40px container
                height={120}
                className="object-cover h-full w-full"
                quality={100}
              />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-white">Ilyas Khan</h3>
              <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online — replies instantly
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                title="Clear Chat"
                className="p-2 text-slate-500 hover:text-red-400 transition-colors"
              >
                <FaTrashCan className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={toggleChat}
                className="p-2 text-slate-400 hover:text-white transition-colors"
              >
                <FaXmark className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[380px] overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.sender === 'user'
                  ? 'bg-violet-600 text-white rounded-tr-none'
                  : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-none'
                  }`}>
                  <p>{msg.text}</p>
                  <p className="text-[9px] mt-1 opacity-50 text-right">{msg.time}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1">
                  <div className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <div className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <div className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/5 bg-white/5 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="flex-1 bg-slate-950/50 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-violet-500/50 transition-colors"
            />
            <button
              onClick={handleSend}
              className="h-8 w-8 flex items-center justify-center rounded-full bg-violet-600 text-white hover:bg-violet-500 transition-colors disabled:opacity-50"
              disabled={!inputValue.trim()}
            >
              <FaPaperPlane className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
