import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, AlertTriangle, CheckCircle2, Swords, Zap } from 'lucide-react';
import { getMatchInsights } from '../services/geminiService';

interface AIInsightsProps {
  match: any;
  liveUpdate?: any;
}

export default function AIInsights({ match, liveUpdate }: AIInsightsProps) {
  const [insights, setInsights] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<'insights' | 'beat_ai'>('insights');

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      const data = await getMatchInsights(match);
      setInsights(data);
      setLoading(false);
    };
    fetchInsights();
  }, [match]);

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <Brain size={120} />
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-500/20 rounded-lg flex items-center justify-center border border-violet-500/30">
            <Sparkles size={18} className="text-violet-400" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-widest">AI Coach</h3>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Gemini 3.1 Flash</p>
          </div>
        </div>
        <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800">
          <button 
            onClick={() => setMode('insights')}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all ${mode === 'insights' ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
          >
            Insights
          </button>
          <button 
            onClick={() => setMode('beat_ai')}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all flex items-center gap-1.5 ${mode === 'beat_ai' ? 'bg-violet-500 text-white' : 'text-zinc-500'}`}
          >
            <Swords size={10} />
            Beat AI
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'insights' ? (
          <motion.div
            key="insights"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-4"
          >
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-4 bg-zinc-800 rounded-full animate-pulse w-full" style={{ width: `${100 - i * 10}%` }} />
                ))}
              </div>
            ) : (
              <div className="prose prose-invert prose-sm max-w-none text-zinc-400 leading-relaxed">
                {insights?.split('\n').map((line, i) => (
                  <p key={i} className="mb-2 flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-violet-500 rounded-full flex-shrink-0" />
                    {line.replace(/^\* |^- /, '')}
                  </p>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="beat_ai"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-6"
          >
            <div className="p-4 bg-violet-500/10 border border-violet-500/20 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-violet-400" />
                <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Real-time Nudge</span>
              </div>
              <p className="text-xs text-zinc-300 font-medium">
                "Based on Pathirana's yorker accuracy (85%), a <span className="text-white font-bold">Dot Ball (0)</span> or <span className="text-white font-bold">Single (1)</span> is highly likely next."
              </p>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700">
                  <Brain size={20} className="text-violet-400" />
                </div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">AI Predicts</span>
                <span className="text-2xl font-black text-white">{liveUpdate?.aiPrediction || '1'}</span>
              </div>
              <div className="h-8 w-[1px] bg-zinc-800" />
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700">
                  <Swords size={20} className="text-emerald-400" />
                </div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Your Streak</span>
                <span className="text-2xl font-black text-emerald-400">5x</span>
              </div>
            </div>

            <p className="text-[10px] text-zinc-500 text-center font-bold uppercase tracking-widest">
              Beat the AI 3 times in a row to unlock the <span className="text-violet-400">"AI Slayer"</span> badge
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
