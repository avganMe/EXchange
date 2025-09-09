
import React, { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';
import { ChatMessage, MessageAuthor } from '../types';
import { streamAIResponse } from '../services/geminiService';
import { COLORS } from '../constants';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { author: MessageAuthor.AI, text: "Hello! I'm DeFiAI, your personal trading assistant. How can I help you analyze the market today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { author: MessageAuthor.USER, text: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await streamAIResponse(input.trim());
      
      let aiResponseText = '';
      setMessages(prev => [...prev, { author: MessageAuthor.AI, text: '' }]);

      for await (const chunk of stream) {
        aiResponseText += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { author: MessageAuthor.AI, text: aiResponseText };
          return newMessages;
        });
      }

    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = { 
        author: MessageAuthor.AI, 
        text: "I'm sorry, but I'm having trouble connecting right now. Please try again later." 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <Header title="AI Personal Assistant" subtitle="Your intelligent guide to the world of DeFi" />
      <div className="flex-1 bg-[#0F3E7A] rounded-xl shadow-lg flex flex-col p-4 overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.author === MessageAuthor.USER ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-lg p-3 rounded-lg ${msg.author === MessageAuthor.USER ? 'bg-[#007BFF] text-white' : 'bg-[#0A2E5E] text-gray-200'}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1].author === MessageAuthor.USER && (
            <div className="flex justify-start">
               <div className="max-w-lg p-3 rounded-lg bg-[#0A2E5E] text-gray-200">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="mt-4 flex items-center border-t border-gray-700 pt-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about market trends, portfolio analysis..."
            className="flex-1 bg-[#0A2E5E] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00C1D4]"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading}
            className="ml-3 bg-[#007BFF] text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Thinking...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
