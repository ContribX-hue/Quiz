import React from 'react';
import { Sun, Moon, Home, BarChart2 } from 'lucide-react';

interface NavbarProps {
  ecoMode: boolean;
  setEcoMode: (v: boolean) => void;
  showProgress: boolean;
  setShowProgress: (v: boolean) => void;
  completedCount: number;
  showJoin?: boolean;
  setShowJoin?: (v: boolean) => void;
}

export function Navbar({ ecoMode, setEcoMode, showProgress, setShowProgress, completedCount, showJoin = false, setShowJoin }: NavbarProps) {
  return (
    <nav className="w-full z-30">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
  <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-md">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div className="text-white font-bold text-lg">Quiz-x</div>
          <div className="hidden md:flex items-center space-x-4 ml-6 text-white/90">
            <a className="hover:underline" href="#home">Home</a>
            <button onClick={() => setShowJoin && setShowJoin(!showJoin)} className="hover:underline bg-transparent">Join Game</button>
            <a className="hover:underline" href="#leaderboard">Leaderboard</a>
            <a className="hover:underline" href="#profile">Profile</a>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 text-white/90">
            <BarChart2 className="w-5 h-5" />
            <span className="text-sm">Progress</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowProgress(!showProgress)}
              className="relative flex items-center space-x-2 bg-white/10 hover:bg-white/20 transition-colors px-3 py-2 rounded-lg text-white mr-2"
              title="Open progress overview"
              aria-expanded={showProgress}
            >
              <BarChart2 className="w-4 h-4" />
              <span className="text-sm">Progress</span>
              {completedCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full">{completedCount}</span>
              )}
            </button>

            <button
              onClick={() => setEcoMode(!ecoMode)}
              className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 transition-colors px-3 py-2 rounded-lg text-white"
              aria-pressed={ecoMode}
              title="Toggle Eco Mode (reduces motion & uses energy-saving palette)">
              {ecoMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="text-sm">{ecoMode ? 'Eco' : 'Normal'}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
