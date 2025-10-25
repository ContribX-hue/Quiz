import React from 'react';
import ProgressGraph from './ProgressGraph';
import { UserProgress } from '../types';
import { X } from 'lucide-react';

interface Props {
  progress: UserProgress | null;
  onClose: () => void;
}

export function ProgressModal({ progress, onClose }: Props) {
  if (!progress) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative max-w-3xl w-full mx-4">
        <div className="bg-white/6 frosted-panel rounded-2xl p-6 text-white shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Your Progress</h2>
            <button onClick={onClose} className="text-white/80 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <ProgressGraph progress={progress} />

          <div className="mt-4">
            <h3 className="text-lg font-semibold mb-2">Achievements</h3>
            {progress.completedLevels.length === 0 ? (
              <div className="text-sm text-white/80">No badges yet — complete a level to earn one!</div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {progress.completedLevels.map((lvl) => (
                  <div key={lvl} className="px-3 py-1 rounded-full bg-white/10 text-white text-sm">
                    {lvl.replace('-', ' ')} badge
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressModal;
