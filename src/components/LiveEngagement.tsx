import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { io, Socket } from 'socket.io-client';
import { Zap, TrendingUp, Award, Clock, Info, Shield, Target } from 'lucide-react';
import { LiveUpdate } from '../types';

interface LiveEngagementProps {
  matchId: string;
}

export default function LiveEngagement({ matchId }: LiveEngagementProps) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [matchState, setMatchState] = useState<LiveUpdate | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(50);
  const [timeLeft, setTimeLeft] = useState(10);
  const [showContext, setShowContext] = useState(false);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('match_update', (state: LiveUpdate) => {
      setMatchState(state);
      setTimeLeft(10);
      setPrediction(null);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handlePredict = (value: string) => {
    if (prediction || timeLeft === 0) return;
    setPrediction(value);
    socket?.emit('place_prediction', { 
      matchId, 
      ball: 'next', 
      value,
      confidence 
    });
  };

  const options = [
    { id: '0', label: '0', color: 'bg-zinc-800' },
    { id: '1', label: '1', color: 'bg-zinc-800' },
    { id: '2', label: '2', color: 'bg-zinc-800' },
    { id: '4', label: '4', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    { id: '6', label: '6', color: 'bg-violet-500/20 text-violet-400 border-violet-500/30' },
    { id: 'W', label: 'W', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  ];

  if (!matchState) return null;

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Clutch Moment Banner */}
      <AnimatePresence>
        {matchState.clutchMoment && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-amber-500 text-zinc-950 text-[10px] font-black uppercase tracking-[0.2em] py-1 text-center -mx-6 -mt-6 mb-6 flex items-center justify-center gap-2"
          >
            <Zap size={12} fill="currentColor" />
            Clutch Moment: {matchState.clutchMoment} ({matchState.xpMultiplier}x XP)
            <Zap size={12} fill="currentColor" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800">
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: `${(timeLeft / 10) * 100}%` }}
          transition={{ duration: 1, ease: 'linear' }}
          className="h-full bg-emerald-500"
        />
      </div>

      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-2xl font-black text-white tracking-tighter">
              {matchState.score}
            </h3>
            <span className="px-2 py-0.5 bg-zinc-800 rounded text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
              Live
            </span>
          </div>
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
            Last Ball: <span className="text-white">{matchState.lastBall}</span>
          </p>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
            <Clock size={12} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Next Ball</span>
          </div>
          <span className={`text-2xl font-mono font-bold ${timeLeft < 3 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
            0:{timeLeft.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Context Overlay Toggle */}
      <button 
        onClick={() => setShowContext(!showContext)}
        className="w-full flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-xl mb-6 hover:bg-zinc-800 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Info size={14} className="text-emerald-400" />
          <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">Match Context (IPL 2008-2025 Data)</span>
        </div>
        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{showContext ? 'Hide' : 'Show'}</span>
      </button>

      <AnimatePresence>
        {showContext && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-6 space-y-3"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Batsman Form</p>
                <p className="text-[10px] text-zinc-300 font-medium">{matchState.context.batsmanStats}</p>
              </div>
              <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Bowler Stats</p>
                <p className="text-[10px] text-zinc-300 font-medium">{matchState.context.bowlerStats}</p>
              </div>
            </div>
            <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Last 6 Balls</p>
              <div className="flex gap-2">
                {matchState.context.last6Balls.map((ball, i) => (
                  <span key={i} className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400 border border-zinc-700">
                    {ball}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confidence Meter */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <Target size={14} className="text-emerald-400" />
            <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Confidence Meter</h4>
          </div>
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{confidence}% Confidence</span>
        </div>
        <input 
          type="range" 
          min="10" 
          max="100" 
          step="10"
          value={confidence}
          onChange={(e) => setConfidence(parseInt(e.target.value))}
          disabled={!!prediction || timeLeft === 0}
          className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Low Risk (5 XP)</span>
          <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">High Risk (50 XP)</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            disabled={timeLeft === 0 || !!prediction}
            onClick={() => handlePredict(opt.id)}
            className={`h-14 rounded-xl border flex items-center justify-center text-lg font-black transition-all active:scale-95 ${
              prediction === opt.id 
                ? 'bg-emerald-500 text-zinc-950 border-emerald-400 scale-105 shadow-lg shadow-emerald-500/20' 
                : timeLeft === 0 || !!prediction
                ? 'opacity-40 cursor-not-allowed border-zinc-800'
                : `${opt.color} border-zinc-700 hover:border-zinc-500`
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {prediction && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 flex items-center gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
          >
            <Shield size={18} className="text-emerald-400" />
            <div>
              <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest">Prediction Locked</p>
              <p className="text-xs text-zinc-400">
                <span className="text-white font-bold">{prediction}</span> at <span className="text-white font-bold">{confidence}%</span> confidence.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
