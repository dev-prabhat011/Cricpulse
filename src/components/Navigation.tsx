import React from 'react';
import { Home, Trophy, Users, BarChart2, Bell, TrendingUp } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'prediction', icon: BarChart2, label: 'Predict' },
    { id: 'stats', icon: TrendingUp, label: 'Stats' },
    { id: 'fantasy', icon: Trophy, label: 'Fantasy' },
    { id: 'social', icon: Users, label: 'Social' },
    { id: 'leaderboard', icon: BarChart2, label: 'Rank' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-900/90 backdrop-blur-md border-t border-zinc-800 px-4 py-2 z-50">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center p-2 transition-colors ${
              activeTab === tab.id ? 'text-emerald-400' : 'text-zinc-500'
            }`}
          >
            <tab.icon size={20} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
