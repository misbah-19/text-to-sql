import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Maximize2, Minimize2, MessageSquare, History, Terminal } from 'lucide-react';
import axios from 'axios';

const SQLChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'history'
  const [messages, setMessages] = useState([]);
  const [userHistory, setUserHistory] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestions = [
    "What is SQL?",
    "Explain JOIN",
    "Show example query"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen && activeTab === 'chat') scrollToBottom();
  }, [messages, isOpen, activeTab]);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sql-tutor-history');
    if (saved) {
      try {
        setUserHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
  }, []);

  const saveToHistory = (text) => {
    const newItem = {
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updated = [newItem, ...userHistory].slice(0, 50);
    setUserHistory(updated);
    localStorage.setItem('sql-tutor-history', JSON.stringify(updated));
  };

  const handleSend = async (messageText) => {
    if (!messageText.trim()) return;
    
    const userMessage = { role: "user", content: messageText };
    const currentHistory = [...messages];
    
    setMessages([...currentHistory, userMessage]);
    setInput("");
    setIsLoading(true);
    saveToHistory(messageText);
    setActiveTab('chat');

    try {
      const payload = {
        message: messageText,
        history: currentHistory.map(m => ({ role: m.role, content: m.content }))
      };
      
      const API_URL = 'https://text-to-sql-ou77.onrender.com/api/chat';
      const res = await axios.post(API_URL, payload);
      
      const botMessage = { role: "assistant", content: res.data.reply };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage = { role: "assistant", content: "Sorry, I am having trouble connecting. Please try again!" };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = (content) => {
    // Basic detection for code blocks (triple backticks)
    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const code = part.replace(/```(sql|javascript|python|html|css)?/i, '').replace(/```$/, '').trim();
        return (
          <div key={index} className="my-3 rounded-lg overflow-hidden border border-gray-700 shadow-inner">
            <div className="bg-gray-800 px-3 py-1 flex items-center justify-between border-b border-gray-700">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider flex items-center gap-1">
                <Terminal size={10} /> CODE
              </span>
            </div>
            <pre className="bg-[#1e1e1e] p-4 text-green-400 font-mono text-xs overflow-x-auto leading-relaxed scrollbar-thin scrollbar-thumb-gray-700">
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      
      // Inline code (single backticks)
      const inlineParts = part.split(/(`[^`]+`)/g);
      return (
        <span key={index}>
          {inlineParts.map((inlinePart, i) => {
            if (inlinePart.startsWith('`') && inlinePart.endsWith('`')) {
              return (
                <code key={i} className="px-1.5 py-0.5 rounded bg-gray-800 text-indigo-300 font-mono text-[0.9em]">
                  {inlinePart.slice(1, -1)}
                </code>
              );
            }
            return inlinePart;
          })}
        </span>
      );
    });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 left-6 w-16 h-16 sm:w-14 sm:h-14 bg-indigo-600 hover:bg-indigo-500 rounded-full flex items-center justify-center shadow-lg transition-all z-50 transform active:scale-95 ${isOpen ? 'scale-0' : 'scale-100 hover:scale-110'}`}
        aria-label="Open SQL Tutor Chat"
      >
        <MessageSquare className="text-white" size={isMaximized ? 28 : 24} />
      </button>

      {isOpen && (
        <div 
          className={`fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden font-sans transition-all duration-300 ease-in-out ${
            isMaximized 
              ? 'w-[calc(100vw-32px)] h-[85vh] sm:w-[600px] sm:h-[520px]' 
              : 'w-[calc(100vw-32px)] h-[70vh] sm:w-[320px] sm:h-[420px]'
          }`}
        >
          {/* Header */}
          <div className="bg-gray-800 p-3 flex justify-between items-center border-b border-gray-700">
            <h3 className="text-white font-semibold flex items-center gap-2">
              SQL Tutor 🎓
            </h3>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setIsMaximized(!isMaximized)} 
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                title={isMaximized ? "Restore" : "Maximize"}
              >
                {isMaximized ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-700 bg-gray-800/50">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === 'chat' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <MessageSquare size={14} /> Chat
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                activeTab === 'history' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <History size={14} /> History
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto bg-gray-900 relative">
            {activeTab === 'chat' ? (
              <div className="p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="space-y-4 animate-in fade-in duration-500">
                    <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                      <p className="text-gray-300 text-sm leading-relaxed mb-3">
                        Hey there! 👋 I'm your SQL Tutor. Ready to learn how to query databases?
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {suggestions.map((s, i) => (
                          <button
                            key={i}
                            onClick={() => handleSend(s)}
                            className="text-xs px-3 py-1.5 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 transition-all hover:scale-105 active:scale-95"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                    <div className={`p-3 rounded-2xl max-w-[85%] sm:max-w-[90%] break-words shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                        : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-tl-none'
                    }`}>
                      <div className="text-base sm:text-sm whitespace-pre-wrap">{renderContent(msg.content)}</div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start animate-in fade-in duration-300">
                    <div className="p-3 bg-gray-800 border border-gray-700 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            ) : (
              <div className="p-4 space-y-2 animate-in fade-in duration-300">
                {userHistory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center pt-10 text-gray-500">
                    <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mb-3">
                      <History size={20} />
                    </div>
                    <p className="text-sm">No history yet. Start chatting! 💬</p>
                  </div>
                ) : (
                  userHistory.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(item.text)}
                      className="w-full text-left p-3 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-indigo-500/50 transition-all group"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs text-indigo-400 font-medium font-mono">USER QUERY</span>
                        <span className="text-[10px] text-gray-500">{item.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-200 line-clamp-2 group-hover:text-white transition-colors">
                        {item.text}
                      </p>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Input Area */}
          {activeTab === 'chat' && (
            <div className="p-3 sm:p-4 bg-gray-800 border-t border-gray-700 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Ask a question..."
                className="flex-1 bg-gray-900 text-white placeholder-gray-500 rounded-xl px-4 py-3 sm:py-2 outline-none focus:ring-2 focus:ring-indigo-500/50 border border-gray-700 transition-all text-base sm:text-sm"
              />
              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isLoading}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white p-3 sm:p-2.5 rounded-xl transition-all flex items-center justify-center shrink-0 shadow-lg shadow-indigo-900/20 active:scale-95"
              >
                <Send size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default SQLChatbot;
