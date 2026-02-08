import React, { useState, useRef, useEffect } from 'react';
import { ClayCard, ClayButton, ClayInput } from './ClayComponents';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, LoadingState } from '../types';
import { Send, Bot, User, Sparkles } from 'lucide-react';

export const GeminiChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hei! Jeg er Loki. Har du spørsmål om presentasjonen, koding, eller hvorfor "Glassko-effekten" er viktig?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || status === LoadingState.LOADING) return;

    const userText = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setStatus(LoadingState.LOADING);

    try {
      // Get only last few messages for context to save tokens, but Gemini service handles history formatting
      const responseText = await sendMessageToGemini(userText, messages);
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: responseText || "Beklager, jeg mistet tankerekken min. Prøv igjen?" 
      }]);
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Au da! Noe gikk galt i den digitale hjernen min. Sjekk API-nøkkelen din.", isError: true }]);
      setStatus(LoadingState.ERROR);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <ClayCard className="h-[600px] flex flex-col p-0! overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-[#A78BFA] to-[#7C3AED] p-4 flex items-center gap-3">
        <div className="bg-white p-2 rounded-full">
             {/* Simple Loki Logo Placeholder using Emoji/Icon if image fails load */}
             <Bot className="text-[#7C3AED]" size={24} />
        </div>
        <div>
            <h3 className="text-white font-nunito font-bold text-lg">Spør Loki</h3>
            <p className="text-white/80 text-xs font-medium">Din AI-mentor (Gemini Powered)</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'model' ? 'bg-[#E0F2FE] text-[#0EA5E9]' : 'bg-[#FCE7F3] text-[#DB2777]'}`}>
              {msg.role === 'model' ? <Sparkles size={20} /> : <User size={20} />}
            </div>
            <div 
                className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-[#7C3AED] text-white rounded-tr-sm' 
                    : msg.isError 
                        ? 'bg-red-100 text-red-800 rounded-tl-sm'
                        : 'bg-white text-[#332F3A] rounded-tl-sm shadow-sm'
                }`}
            >
                {msg.text}
            </div>
          </div>
        ))}
        {status === LoadingState.LOADING && (
            <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#E0F2FE] flex items-center justify-center">
                    <Sparkles size={20} className="text-[#0EA5E9] animate-spin" />
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-sm text-[#635F69] text-sm italic">
                    Loki tenker...
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/40 border-t border-white/20">
        <div className="relative">
            <ClayInput 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Spør om glassko-effekten eller koding..."
                className="pr-16"
            />
            <button 
                onClick={handleSend}
                disabled={status === LoadingState.LOADING || !inputValue.trim()}
                className="absolute right-2 top-2 h-10 w-10 bg-[#7C3AED] rounded-xl flex items-center justify-center text-white hover:bg-[#6D28D9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Send size={18} />
            </button>
        </div>
      </div>
    </ClayCard>
  );
};