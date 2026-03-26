import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Zap, 
  TrendingUp, 
  Users, 
  Bell, 
  Search, 
  Sparkles,
  Info,
  ShieldCheck,
  Flame,
  LayoutGrid,
  X,
  CheckCircle2,
  Lock,
  Star,
  ChevronRight,
  Target
} from 'lucide-react';
import Navigation from './components/Navigation';
import MatchCard from './components/MatchCard';
import LiveEngagement from './components/LiveEngagement';
import AIInsights from './components/AIInsights';
import SocialHub from './components/SocialHub';
import Leaderboard from './components/Leaderboard';
import HistoricalStats from './components/HistoricalStats';
import { Match, User, Mission } from './types';

const MOCK_USER: User = {
  id: 'u1',
  name: 'Prasun',
  xp: 12500,
  level: 42,
  badges: ['Early Adopter', 'Streak Master'],
  rank: 1242,
  streak: 5,
  streakInsuranceUsed: false,
  archetype: 'Death Over Specialist',
  loyaltyTeam: 'Mumbai Indians'
};

const MOCK_MISSIONS: Mission[] = [
  { id: 'm1', title: 'Predict 10 Balls', description: 'Make 10 ball-by-ball predictions', progress: 7, target: 10, reward: 500, completed: false },
  { id: 'm2', title: 'Streak Master', description: 'Get 3 correct in a row', progress: 1, target: 3, reward: 1000, completed: false },
  { id: 'm3', title: 'AI Slayer', description: 'Beat the AI Coach prediction', progress: 0, target: 1, reward: 2000, completed: false },
];

const MOCK_MATCHES: Match[] = [
  {
    id: 'ipl-2026-01',
    team1: 'CSK',
    team2: 'RCB',
    team1Logo: 'https://picsum.photos/seed/csk/100',
    team2Logo: 'https://picsum.photos/seed/rcb/100',
    status: 'live',
    time: 'Live Now',
    venue: 'M. Chinnaswamy Stadium, Bengaluru'
  },
  {
    id: 'ipl-2026-02',
    team1: 'MI',
    team2: 'GT',
    team1Logo: 'https://picsum.photos/seed/mi/100',
    team2Logo: 'https://picsum.photos/seed/gt/100',
    status: 'upcoming',
    time: 'Tomorrow, 7:30 PM',
    venue: 'Wankhede Stadium, Mumbai'
  },
  {
    id: 'ipl-2026-03',
    team1: 'KKR',
    team2: 'SRH',
    team1Logo: 'https://picsum.photos/seed/kkr/100',
    team2Logo: 'https://picsum.photos/seed/srh/100',
    status: 'upcoming',
    time: 'Mar 21, 7:30 PM',
    venue: 'Eden Gardens, Kolkata'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(MOCK_MATCHES[0]);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [user, setUser] = useState<User>(MOCK_USER);

  const handlePredict = (match: Match) => {
    setSelectedMatch(match);
    setActiveTab('prediction');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans pb-24 selection:bg-emerald-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 px-4 py-4">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap size={18} className="text-zinc-950" fill="currentColor" />
            </div>
            <h1 className="text-xl font-black tracking-tighter uppercase italic">CricPulse</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-zinc-400 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button className="text-zinc-400 hover:text-white transition-colors relative">
              <Bell size={20} />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full border-2 border-zinc-950" />
            </button>
            <button 
              onClick={() => setShowRoadmap(true)}
              className="text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Info size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              {/* User Stats Hero */}
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-3xl p-6 shadow-xl shadow-emerald-500/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
                  <Trophy size={120} className="text-white" />
                </div>
                <div className="relative z-10">
                  <p className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest mb-1">Welcome Back, {user.name}</p>
                  <h2 className="text-2xl font-black text-white tracking-tighter mb-4">Level {user.level} · {user.archetype}</h2>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Flame size={12} className="text-orange-300" />
                        <span className="text-[8px] font-bold text-emerald-100 uppercase tracking-widest">Streak</span>
                      </div>
                      <p className="text-lg font-black text-white">{user.streak}x</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                      <div className="flex items-center gap-1.5 mb-1">
                        <ShieldCheck size={12} className="text-emerald-200" />
                        <span className="text-[8px] font-bold text-emerald-100 uppercase tracking-widest">Insurance</span>
                      </div>
                      <p className="text-lg font-black text-white">READY</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Trophy size={12} className="text-yellow-300" />
                        <span className="text-[8px] font-bold text-emerald-100 uppercase tracking-widest">Rank</span>
                      </div>
                      <p className="text-lg font-black text-white">#{user.rank}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Daily Missions */}
              <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Daily Missions</h3>
                  <span className="text-[10px] font-bold text-emerald-400">2/3 Done</span>
                </div>
                <div className="space-y-4">
                  {MOCK_MISSIONS.map(mission => (
                    <div key={mission.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-200">{mission.title}</span>
                        <span className="text-[10px] font-bold text-zinc-500">{mission.progress}/{mission.target}</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(mission.progress / mission.target) * 100}%` }}
                          className="h-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Live Match Engagement */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                    <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Live Match</h3>
                  </div>
                  <button className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">View All</button>
                </div>
                <LiveEngagement matchId={MOCK_MATCHES[0].id} />
              </section>

              {/* Season Journey */}
              <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Star size={80} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-yellow-500/20 border border-yellow-500/30 rounded-xl flex items-center justify-center text-yellow-500">
                      <Star size={20} fill="currentColor" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold tracking-tight">Season Journey</h3>
                      <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Tier 12 of 50 • 2,400 XP to next</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {[11, 12, 13, 14].map((tier) => (
                      <div key={tier} className={`flex-shrink-0 w-20 p-3 rounded-xl border ${tier === 12 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-950 border-zinc-800'} flex flex-col items-center gap-2`}>
                        <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Tier {tier}</span>
                        {tier < 12 ? (
                          <CheckCircle2 size={16} className="text-emerald-500" />
                        ) : tier === 12 ? (
                          <div className="w-6 h-6 bg-emerald-500 rounded-md flex items-center justify-center text-zinc-950 font-black text-[10px]">GO</div>
                        ) : (
                          <Lock size={16} className="text-zinc-700" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Upcoming Matches */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Upcoming Matches</h3>
                  <button className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Schedule</button>
                </div>
                {MOCK_MATCHES.filter(m => m.status === 'upcoming').map(match => (
                  <MatchCard key={match.id} match={match} onPredict={handlePredict} />
                ))}
              </section>
            </motion.div>
          )}

          {activeTab === 'prediction' && (
            <motion.div
              key="prediction"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setActiveTab('home')} className="p-2 bg-zinc-900 rounded-lg border border-zinc-800">
                  <ChevronRight size={20} className="rotate-180" />
                </button>
                <h2 className="text-xl font-black tracking-tighter uppercase italic">Match Center</h2>
              </div>

              {selectedMatch && (
                <div className="space-y-6">
                  <MatchCard match={selectedMatch} onPredict={() => {}} />
                  <AIInsights match={selectedMatch} />
                  <LiveEngagement matchId={selectedMatch.id} />
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Leaderboard />
            </motion.div>
          )}

          {activeTab === 'social' && (
            <motion.div
              key="social"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <SocialHub />
            </motion.div>
          )}

          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <HistoricalStats />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Roadmap Modal */}
      <AnimatePresence>
        {showRoadmap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center">
                    <LayoutGrid size={24} className="text-zinc-950" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">CricPulse Vision</h2>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Startup MVP Roadmap</p>
                  </div>
                </div>
                <button onClick={() => setShowRoadmap(false)} className="text-zinc-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <ShieldCheck size={14} /> Legal Compliance
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    CricPulse is a <strong>100% Free-to-Play</strong> platform. It operates as a "Game of Skill" under Indian law. No real money is used for entry or rewards, ensuring full compliance with state-specific regulations.
                  </p>
                </section>

                <section>
                  <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Sparkles size={14} /> Core Innovations
                  </h3>
                  <ul className="space-y-3 text-sm text-zinc-400">
                    <li className="flex gap-3"><span className="text-emerald-400 font-bold">01</span> <strong>AI Coach:</strong> Real-time strategic nudges and performance analysis.</li>
                    <li className="flex gap-3"><span className="text-emerald-400 font-bold">02</span> <strong>Next-ball Predictor:</strong> High-speed micro-gaming during live matches.</li>
                    <li className="flex gap-3"><span className="text-emerald-400 font-bold">03</span> <strong>Streak Insurance:</strong> Protect your progress with daily safety nets.</li>
                    <li className="flex gap-3"><span className="text-emerald-400 font-bold">04</span> <strong>Season Journey:</strong> Battle-pass style progression for long-term retention.</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Target size={14} /> MVP Roadmap
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-emerald-500" />
                        <div className="w-[1px] h-full bg-zinc-800" />
                      </div>
                      <div className="pb-4">
                        <h4 className="text-xs font-bold text-white uppercase tracking-widest">Week 1-2: Core Engine</h4>
                        <p className="text-xs text-zinc-500">Auth, Prediction Engine, and Real-time Score integration.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-zinc-800" />
                      </div>
                      <div className="pb-4">
                        <h4 className="text-xs font-bold text-white uppercase tracking-widest">Week 3-6: AI & Polish</h4>
                        <p className="text-xs text-zinc-500">Gemini-powered insights, UI polish, and Social features.</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              <button 
                onClick={() => setShowRoadmap(false)}
                className="w-full mt-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-2xl transition-all"
              >
                GOT IT
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
