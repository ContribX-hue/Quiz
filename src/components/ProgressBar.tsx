import React from 'react';

// Type-safe level definition
type Level = 'beginner' | 'intermediate' | 'advanced' | 'master';

interface ProgressBarProps {
  current: number;
  total: number;
  level: Level;
  className?: string;
  showPercentage?: boolean;
  animated?: boolean;
}

// Consolidated color configuration
const levelConfig = {
  beginner: { bar: 'bg-blue-500', bg: 'bg-blue-100', label: 'Beginner' },
  intermediate: { bar: 'bg-green-500', bg: 'bg-green-100', label: 'Intermediate' },
  advanced: { bar: 'bg-orange-500', bg: 'bg-orange-100', label: 'Advanced' },
  master: { bar: 'bg-purple-600', bg: 'bg-purple-100', label: 'Master' }
} as const;

export function ProgressBar({ 
  current, 
  total, 
  level, 
  className = '',
  showPercentage = false,
  animated = true 
}: ProgressBarProps) {
  // Handle edge cases - prevent negative values and overflow
  const validCurrent = Math.max(0, Math.min(current, total));
  const percentage = total > 0 ? (validCurrent / total) * 100 : 0;
  
  // Get configuration with fallback
  const config = levelConfig[level] || levelConfig.beginner;
  
  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 capitalize">
          {config.label} Level
        </span>
        <span className="text-sm text-gray-600">
          {validCurrent} / {total}
          {showPercentage && ` (${Math.round(percentage)}%)`}
        </span>
      </div>
      <div 
        className={`w-full h-3 ${config.bg} rounded-full overflow-hidden`}
        role="progressbar"
        aria-valuenow={validCurrent}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${level} level progress`}
      >
        <div
          className={`h-full ${config.bar} ${animated ? 'transition-all duration-500 ease-out' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
