import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Zap } from 'lucide-react';
import { Match } from '../types';

interface MatchCardProps {
  match: Match;
  onPredict: (match: Match) => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onPredict }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-4 shadow-xl overflow-hidden relative group"
    >
      {match.status === 'live' && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Live</span>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col items-center gap-2 w-1/3">
          <div className="w-14 h-14 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700 p-2">
            <img src={match.team1Logo} alt={match.team1} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <span className="text-sm font-bold text-zinc-100">{match.team1}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-xs font-black text-zinc-600 italic tracking-tighter">VS</span>
          <div className="h-[1px] w-12 bg-zinc-800" />
        </div>

        <div className="flex flex-col items-center gap-2 w-1/3">
          <div className="w-14 h-14 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700 p-2">
            <img src={match.team2Logo} alt={match.team2} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <span className="text-sm font-bold text-zinc-100">{match.team2}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <Clock size={12} />
            <span className="text-[11px] font-medium">{match.time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-500">
            <MapPin size={12} />
            <span className="text-[11px] font-medium truncate max-w-[120px]">{match.venue}</span>
          </div>
        </div>

        <button
          onClick={() => onPredict(match)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-500/10"
        >
          <Zap size={14} fill="currentColor" />
          PREDICT NOW
        </button>
      </div>
    </motion.div>
  );
};

export default MatchCard;
