import React from 'react';
import ProgressGraph from './ProgressGraph';
import UserCard from './UserCard';
import Badges from './Badges';
import { Lock, CheckCircle, PlayCircle, Trophy } from 'lucide-react';
import { UserProgress } from '../types';

interface DashboardProps {
  progress: UserProgress;
  onLevelSelect: (level: string) => void;
}

export function Dashboard({ progress, onLevelSelect }: DashboardProps) {
  const levels = [
    { id: 'beginner', name: 'Beginner', description: 'C basics & Python fundamentals', color: 'green', icon: PlayCircle },
    { id: 'intermediate', name: 'Intermediate', description: 'JavaScript ES6+ & Java OOP', color: 'blue', icon: PlayCircle },
    { id: 'advanced', name: 'Advanced', description: 'TypeScript, React & Node.js', color: 'purple', icon: PlayCircle },
    { id: 'master', name: 'Master', description: 'SQL, React optimization & frameworks', color: 'red', icon: Trophy },
    { id: 'gk-kids', name: 'GK Kids', description: 'Fun general knowledge for kids', color: 'amber', icon: PlayCircle },
    { id: 'cricket', name: 'Cricket', description: 'Sports - Cricket trivia', color: 'blue', icon: PlayCircle },
    { id: 'sports', name: 'Sports', description: 'Sports general knowledge', color: 'green', icon: PlayCircle }
  ];

  const getLevelStatus = (levelId: string) => {
    const lp = progress.levelProgress[levelId] || [];
    const correctAnswers = lp.filter(Boolean).length;
    const allQuestionsAnswered = lp.length > 0 && lp.every(a => a !== undefined);
    const hasMinimumScore = correctAnswers >= 3;
    const completed = allQuestionsAnswered && hasMinimumScore;
    const unlocked = levelId === 'beginner' || levelId === 'gk-kids' || true;
    const current = progress.currentLevel === levelId;
    return { completed, unlocked, current, correctAnswers, allQuestionsAnswered, hasMinimumScore };
  };

  const colorClasses: Record<string, any> = {
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', button: 'bg-green-600 hover:bg-green-700', progress: 'bg-green-500' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', button: 'bg-blue-600 hover:bg-blue-700', progress: 'bg-blue-500' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', button: 'bg-purple-600 hover:bg-purple-700', progress: 'bg-purple-500' },
    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', button: 'bg-red-600 hover:bg-red-700', progress: 'bg-red-500' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', button: 'bg-amber-600 hover:bg-amber-700', progress: 'bg-amber-500' }
  };

  return (
    <div className="min-h-screen py-8 px-4 text-white">
      <div className="max-w-6xl mx-auto frosted-panel p-6 rounded-2xl shadow-lg text-white">
        <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
          <main className="md:w-2/3">
            <header className="mb-4">
              <h1 className="text-3xl font-bold text-white mb-1">Progressive Quiz Dashboard</h1>
              <p className="text-white/80">Welcome back, <span className="font-semibold text-white">{progress.username}</span>!</p>
            </header>

            <ProgressGraph progress={progress} />

            <div className="grid md:grid-cols-2 gap-6 mt-4">
              {levels.map(level => {
                const { completed, unlocked, current, correctAnswers } = getLevelStatus(level.id);
                const colors = colorClasses[level.color] || colorClasses.green;
                const Icon = level.icon;
                return (
                  <article key={level.id} className={`card-animate ${colors.bg} ${colors.border} border-2 rounded-xl p-6 transition-all duration-200 ${unlocked ? 'hover:shadow-lg cursor-pointer' : 'opacity-60'} ${current ? 'ring-2 ring-blue-500' : ''}`} onClick={() => unlocked && onLevelSelect(level.id)}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-8 h-8 ${colors.text}`} />
                        <div>
                          <h3 className={`text-xl font-bold ${colors.text}`}>{level.name}</h3>
                          <p className="text-gray-600 text-sm">{level.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {completed && <CheckCircle className="w-6 h-6 text-blue-500" />}
                        {!unlocked && <Lock className="w-6 h-6 text-gray-400" />}
                        {current && <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Progress</span>
                        <span className="text-sm text-gray-600">{correctAnswers} / 5</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`h-2 ${colors.progress} rounded-full transition-all duration-500`} style={{ width: `${(correctAnswers / 5) * 100}%` }} />
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-500">{completed ? 'Completed' : 'Available'}</div>
                      <button className={`${colors.button} text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors`} onClick={(e) => { e.stopPropagation(); onLevelSelect(level.id); }}>{current ? 'Continue' : completed ? 'Review' : 'Start'}</button>
                    </div>
                  </article>
                );
              })}
            </div>
          </main>

          <aside className="md:w-1/3 mt-6 md:mt-0 space-y-4">
            <UserCard progress={progress} />
            <div className="bg-white/6 frosted-panel rounded-xl p-4 text-white">
              <h4 className="text-sm font-semibold mb-2">Quick Stats</h4>
              <div className="text-sm text-white/80">Levels completed: {progress.completedLevels.length}</div>
              <div className="text-sm text-white/80">Total score: {progress.totalScore}</div>
            </div>
            <Badges badges={progress.badges} />
          </aside>
        </div>
      </div>
    </div>
  );
}