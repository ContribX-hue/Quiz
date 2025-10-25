import React from 'react';
import { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
}

export function UserCard({ progress }: Props) {
  const initials = progress.username.split(' ').map(s => s[0]).join('').slice(0,2).toUpperCase();
  const completed = progress.completedLevels.length;
  const score = progress.totalScore ?? 0;
  const streak = progress.streak ?? 0;
  const badges = progress.badges ?? [];

  return (
    <div className="bg-white/6 frosted-panel rounded-xl p-4 text-white">
      <div className="flex items-center space-x-3">
        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold">{initials}</div>
        <div>
          <div className="text-lg font-semibold">{progress.username}</div>
          <div className="text-sm text-white/80">{progress.currentLevel?.replace('-', ' ')} level</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div>
          <div className="text-sm text-white/80">Score</div>
          <div className="text-xl font-bold">{score}</div>
        </div>
        <div>
          <div className="text-sm text-white/80">Completed</div>
          <div className="text-xl font-bold">{completed}</div>
        </div>
        <div>
          <div className="text-sm text-white/80">Current</div>
          <div className="text-xl font-bold capitalize">{progress.currentLevel}</div>
        </div>
      </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-sm text-white/80">🔥 Streak</div>
            <div className="text-lg font-bold text-amber-400">{streak}</div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="text-sm text-white/80">Badges</div>
            <div className="flex items-center space-x-2">
              {badges.length === 0 ? (
                <div className="text-sm text-white/60">—</div>
              ) : (
                badges.slice(0,3).map((b) => (
                  <div key={b} className="badge" title={b}>{b.charAt(0).toUpperCase()}</div>
                ))
              )}
            </div>
          </div>
        </div>

      <div className="mt-4 text-sm text-white/80">
        <div className="font-semibold mb-1">Recent activity</div>
        {progress.completedLevels.length === 0 ? (
          <div>No recent completed levels</div>
        ) : (
          <ul className="space-y-1">
            {progress.completedLevels.slice(-3).map((lvl) => (
              <li key={lvl} className="text-sm">{lvl.replace('-', ' ')} completed</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default UserCard;
