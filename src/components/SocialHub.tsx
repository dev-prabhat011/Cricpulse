import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { io, Socket } from 'socket.io-client';
import { Send, Users, MessageSquare, Heart, Share2 } from 'lucide-react';
import { ChatMessage } from '../types';

export default function SocialHub() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'friends'>('chat');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('new_chat', (msg: ChatMessage) => {
      setMessages(prev => [...prev.slice(-49), msg]);
    });

    return () => newSocket.disconnect();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    socket?.emit('send_chat', inputText);
    setInputText('');
  };

  const friends = [
    { id: 'f1', name: 'Rahul', status: 'Predicting...', xp: 11200, avatar: 'https://picsum.photos/seed/rahul/100' },
    { id: 'f2', name: 'Sneha', status: 'Watching Live', xp: 10800, avatar: 'https://picsum.photos/seed/sneha/100' },
    { id: 'f3', name: 'Amit', status: 'Offline', xp: 9500, avatar: 'https://picsum.photos/seed/amit/100' },
  ];

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[500px]">
      <div className="flex bg-zinc-900 border-b border-zinc-800">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'chat' ? 'text-emerald-400 border-b-2 border-emerald-400 bg-emerald-400/5' : 'text-zinc-500'}`}
        >
          <MessageSquare size={14} />
          Live Match Chat
        </button>
        <button 
          onClick={() => setActiveTab('friends')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'friends' ? 'text-emerald-400 border-b-2 border-emerald-400 bg-emerald-400/5' : 'text-zinc-500'}`}
        >
          <Users size={14} />
          Friend Squad
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence mode="wait">
          {activeTab === 'chat' ? (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full opacity-20 py-20">
                  <MessageSquare size={48} />
                  <p className="text-[10px] font-bold uppercase tracking-widest mt-4">No messages yet. Start the hype!</p>
                </div>
              )}
              {messages.map((msg) => (
                <div key={msg.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-500 border border-zinc-700">
                    {msg.userName.substr(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{msg.userName}</span>
                      <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300 bg-zinc-900 p-3 rounded-xl border border-zinc-800 inline-block max-w-full break-words">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </motion.div>
          ) : (
            <motion.div
              key="friends"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Squad Watch Party</span>
                  <button className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                    <Share2 size={12} />
                    Invite
                  </button>
                </div>
                <p className="text-[10px] text-zinc-400">Sync predictions with your friends and earn <span className="text-emerald-400 font-bold">2x Squad Bonus</span>.</p>
              </div>

              {friends.map((friend) => (
                <div key={friend.id} className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full border border-zinc-700" referrerPolicy="no-referrer" />
                      <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-zinc-950 ${friend.status === 'Offline' ? 'bg-zinc-600' : 'bg-emerald-500'}`} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-tight">{friend.name}</h4>
                      <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">{friend.status}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-white tracking-tighter">{friend.xp.toLocaleString()} XP</p>
                    <p className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest">Rank #2</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {activeTab === 'chat' && (
        <div className="p-4 bg-zinc-900 border-t border-zinc-800">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button 
              onClick={sendMessage}
              className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-zinc-950 transition-all active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
