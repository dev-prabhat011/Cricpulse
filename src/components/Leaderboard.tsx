import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

const MOCK_LEADERBOARD = [
  { id: '1', name: 'Prasun', xp: 12500, rank: 1, avatar: 'https://picsum.photos/seed/prasun/100', trend: 'up' },
  { id: '2', name: 'Rahul', xp: 11200, rank: 2, avatar: 'https://picsum.photos/seed/rahul/100', trend: 'down' },
  { id: '3', name: 'Sneha', xp: 10800, rank: 3, avatar: 'https://picsum.photos/seed/sneha/100', trend: 'up' },
  { id: '4', name: 'Amit', xp: 9500, rank: 4, avatar: 'https://picsum.photos/seed/amit/100', trend: 'stable' },
  { id: '5', name: 'Priya', xp: 8200, rank: 5, avatar: 'https://picsum.photos/seed/priya/100', trend: 'up' },
];

export default function Leaderboard() {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="p-6 bg-gradient-to-br from-emerald-500/10 to-transparent border-b border-zinc-800">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
              <Trophy size={20} className="text-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white tracking-tighter uppercase">Global Rankings</h3>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Season 2026 · IPL</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Your Rank</span>
            <span className="text-xl font-black text-emerald-400 tracking-tighter">#1,242</span>
          </div>
        </div>

        <div className="flex justify-between items-end gap-4 px-4 pb-4">
          <div className="flex flex-col items-center gap-2 w-1/3">
            <div className="relative">
              <img src={MOCK_LEADERBOARD[1].avatar} alt={MOCK_LEADERBOARD[1].name} className="w-12 h-12 rounded-full border-2 border-zinc-700" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-zinc-700 rounded-full flex items-center justify-center text-[10px] font-bold text-white border border-zinc-800">2</div>
            </div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest truncate w-full text-center">{MOCK_LEADERBOARD[1].name}</span>
          </div>

          <div className="flex flex-col items-center gap-2 w-1/3 mb-4">
            <div className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-amber-400">
                <Medal size={24} fill="currentColor" />
              </div>
              <img src={MOCK_LEADERBOARD[0].avatar} alt={MOCK_LEADERBOARD[0].name} className="w-16 h-16 rounded-full border-4 border-amber-500/30 shadow-lg shadow-amber-500/10" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-xs font-bold text-zinc-950 border-2 border-zinc-950">1</div>
            </div>
            <span className="text-xs font-black text-white uppercase tracking-widest truncate w-full text-center">{MOCK_LEADERBOARD[0].name}</span>
          </div>

          <div className="flex flex-col items-center gap-2 w-1/3">
            <div className="relative">
              <img src={MOCK_LEADERBOARD[2].avatar} alt={MOCK_LEADERBOARD[2].name} className="w-12 h-12 rounded-full border-2 border-zinc-700" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-zinc-700 rounded-full flex items-center justify-center text-[10px] font-bold text-white border border-zinc-800">3</div>
            </div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest truncate w-full text-center">{MOCK_LEADERBOARD[2].name}</span>
          </div>
        </div>
      </div>

      <div className="divide-y divide-zinc-800">
        {MOCK_LEADERBOARD.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <span className="w-6 text-xs font-black text-zinc-600 italic tracking-tighter">0{user.rank}</span>
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl border border-zinc-800" referrerPolicy="no-referrer" />
              <div>
                <h4 className="text-sm font-bold text-white tracking-tight">{user.name}</h4>
                <div className="flex items-center gap-1.5">
                  <Star size={10} className="text-emerald-400" fill="currentColor" />
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{user.xp.toLocaleString()} XP</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {user.trend === 'up' && <TrendingUp size={14} className="text-emerald-500" />}
              <div className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                Level 42
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
