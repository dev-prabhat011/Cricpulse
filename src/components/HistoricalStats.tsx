import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, Users, Trophy, MapPin, Zap } from 'lucide-react';

const RUN_SCORERS = [
  { name: 'V. Kohli', runs: 7263, team: 'RCB' },
  { name: 'S. Dhawan', runs: 6617, team: 'PBKS' },
  { name: 'D. Warner', runs: 6397, team: 'DC' },
  { name: 'R. Sharma', runs: 6211, team: 'MI' },
  { name: 'S. Raina', runs: 5528, team: 'CSK' },
];

const WICKET_TAKERS = [
  { name: 'Y. Chahal', wickets: 187, team: 'RR' },
  { name: 'D. Bravo', wickets: 183, team: 'CSK' },
  { name: 'P. Chawla', wickets: 179, team: 'MI' },
  { name: 'A. Mishra', wickets: 173, team: 'LSG' },
  { name: 'R. Ashwin', wickets: 171, team: 'RR' },
];

const TEAM_WIN_PCT = [
  { name: 'CSK', pct: 58.4, color: '#F9CD05' },
  { name: 'MI', pct: 56.7, color: '#004BA0' },
  { name: 'KKR', pct: 51.2, color: '#3A225D' },
  { name: 'RCB', pct: 48.5, color: '#EC1C24' },
  { name: 'SRH', pct: 47.8, color: '#FF822E' },
];

const TOSS_IMPACT = [
  { name: 'Win Match', value: 52 },
  { name: 'Lose Match', value: 48 },
];

const COLORS = ['#10b981', '#ef4444'];

export default function HistoricalStats() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-black text-white tracking-tighter flex items-center gap-2">
          <TrendingUp className="text-emerald-400" />
          IPL LEGACY (2008-2025)
        </h2>
        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">
          Deep Dive into 17 Seasons of Cricketing Excellence
        </p>
      </div>

      {/* Top Run Scorers */}
      <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Users size={18} className="text-emerald-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">All-Time Run Scorers</h3>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={RUN_SCORERS} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                stroke="#71717a" 
                fontSize={10} 
                width={70}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#10b981', fontSize: '12px' }}
              />
              <Bar dataKey="runs" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Wicket Takers */}
        <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Zap size={18} className="text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Wicket Masters</h3>
          </div>
          <div className="space-y-4">
            {WICKET_TAKERS.map((player, i) => (
              <div key={player.name} className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-zinc-600">0{i + 1}</span>
                  <div>
                    <p className="text-xs font-bold text-white">{player.name}</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{player.team}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-emerald-400">{player.wickets}</p>
                  <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">Wickets</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Toss Impact */}
        <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Zap size={18} className="text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Toss Advantage %</h3>
          </div>
          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={TOSS_IMPACT}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {TOSS_IMPACT.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-black text-white">52%</span>
              <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Win Rate</span>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Win Toss & Match</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Win Toss & Lose</span>
            </div>
          </div>
        </section>
      </div>

      {/* Team Success */}
      <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Trophy size={18} className="text-emerald-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">Team Win Percentage</h3>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TEAM_WIN_PCT}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" stroke="#71717a" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#71717a" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
              />
              <Bar dataKey="pct" radius={[4, 4, 0, 0]} barSize={40}>
                {TEAM_WIN_PCT.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Venue Trends */}
      <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <MapPin size={18} className="text-emerald-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">Venue Scoring Trends</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Wankhede</p>
            <p className="text-lg font-black text-white">172.4</p>
            <p className="text-[8px] text-emerald-400 font-bold uppercase tracking-widest">Avg 1st Innings</p>
          </div>
          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Chepauk</p>
            <p className="text-lg font-black text-white">158.2</p>
            <p className="text-[8px] text-amber-400 font-bold uppercase tracking-widest">Avg 1st Innings</p>
          </div>
          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Chinnaswamy</p>
            <p className="text-lg font-black text-white">181.5</p>
            <p className="text-[8px] text-violet-400 font-bold uppercase tracking-widest">Avg 1st Innings</p>
          </div>
        </div>
      </section>

      {/* AI Insight Footer */}
      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-4">
        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
          <Zap size={20} className="text-zinc-950" fill="currentColor" />
        </div>
        <div>
          <p className="text-xs font-bold text-white">AI Analyst Tip</p>
          <p className="text-[10px] text-zinc-400 leading-relaxed">
            Historical data shows that teams winning the toss at Wankhede choose to bowl 82% of the time, with a 65% success rate in chasing.
          </p>
        </div>
      </div>
    </div>
  );
}
