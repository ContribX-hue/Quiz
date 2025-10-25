import React from 'react';
import { UserProgress } from '../types';
import { questionData } from '../data/questions';

interface Props {
  progress: UserProgress;
}

const COLORS = ['#60A5FA', '#34D399', '#F59E0B', '#A78BFA', '#FB7185', '#38BDF8'];

export function ProgressGraph({ progress }: Props) {
  const entries = Object.entries(progress.levelProgress || {});
  const levels = entries.map(([level, answers], idx) => {
    const total = (questionData as any)[level]?.length ?? (answers.length || 5);
    const correct = answers.filter(Boolean).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const color = COLORS[idx % COLORS.length];
    return { level, pct, total, correct, color };
  });

  const width = 520;
  const height = 160;
  const padding = 20;
  const gap = 18;
  const barWidth = Math.max(28, Math.floor((width - padding * 2 - gap * (levels.length - 1)) / Math.max(levels.length, 1)));

  return (
    <div className="w-full mb-6">
      <h3 className="text-lg font-semibold text-white mb-3">Progress Overview</h3>
      <div className="bg-white/6 rounded-lg p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40">
          {levels.map((lv, i) => {
            const x = padding + i * (barWidth + gap);
            const barH = Math.max(6, Math.floor((lv.pct / 100) * (height - 60)));
            const y = height - padding - barH - 12;
            return (
              <g key={lv.level}>
                <rect x={x} y={padding} width={barWidth} height={height - padding * 2} rx={8} fill="rgba(255,255,255,0.03)" />
                <rect x={x} y={y} width={barWidth} height={barH} rx={6} fill={lv.color} style={{ transition: 'height 600ms ease, y 600ms ease' }}>
                  <title>{`${lv.level}: ${lv.correct}/${lv.total} (${lv.pct}%)`}</title>
                </rect>
                <text x={x + barWidth / 2} y={height - 6} fontSize={11} textAnchor="middle" fill="#fff" className="capitalize">{lv.level}</text>
                <text x={x + barWidth / 2} y={y - 8} fontSize={12} textAnchor="middle" fill="#fff">{lv.pct}%</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default ProgressGraph;
