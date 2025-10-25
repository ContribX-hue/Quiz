import React, { useMemo, useCallback } from 'react';
import { Lock, CheckCircle, PlayCircle, Trophy, LucideIcon } from 'lucide-react';
import { UserProgress } from '../types'; // Assuming UserProgress is in this file

// --- 1. ENHANCED TYPES ---

type LevelId = 'beginner' | 'intermediate' | 'advanced' | 'master';
type ColorId = 'green' | 'blue' | 'purple' | 'red';

interface Level {
  id: LevelId;
  name: string;
  description: string;
  color: ColorId;
  icon: LucideIcon;
}

interface LevelStatus {
  completed: boolean;
  unlocked: boolean;
  current: boolean;
  correctAnswers: number;
  allQuestionsAnswered: boolean;
  hasMinimumScore: boolean;
}

// Merged type for our memoized data
type LevelWithStatus = Level & LevelStatus;

// Props for the new LevelCard component
interface LevelCardProps {
  level: LevelWithStatus;
  colors: ColorClassValue;
  onSelect: (levelId: LevelId) => void;
}

// Props for the Dashboard
interface DashboardProps {
  progress: UserProgress;
  onLevelSelect: (level: string) => void;
}

// Type for the color classes object
type ColorClassValue = {
  bg: string;
  border: string;
  text: string;
  button: string;
  progress: string;
};

// --- 2. CONSTANTS (Moved outside component) ---

const MIN_SCORE_TO_PASS = 3;
const TOTAL_QUESTIONS_PER_LEVEL = 5;
const LEVEL_ORDER: LevelId[] = ['beginner', 'intermediate', 'advanced', 'master'];

const LEVELS: Level[] = [
  {
    id: 'beginner',
    name: 'Beginner',
    description: 'C basics & Python fundamentals',
    color: 'green',
    icon: PlayCircle
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    description: 'JavaScript ES6+ & Java OOP',
    color: 'blue',
    icon: PlayCircle
  },
  {
    id: 'advanced',
    name: 'Advanced',
    description: 'TypeScript, React & Node.js',
    color: 'purple',
    icon: PlayCircle
  },
  {
    id: 'master',
    name: 'Master',
    description: 'SQL, React optimization & frameworks',
    color: 'red',
    icon: Trophy
  }
];

const COLOR_CLASSES: Record<ColorId, ColorClassValue> = {
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
    button: 'bg-green-600 hover:bg-green-700',
    progress: 'bg-green-500'
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    button: 'bg-blue-600 hover:bg-blue-700',
    progress: 'bg-blue-500'
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-800',
    button: 'bg-purple-600 hover:bg-purple-700',
    progress: 'bg-purple-500'
  },
  red: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    button: 'bg-red-600 hover:bg-red-700',
    progress: 'bg-red-500'
  }
};

// --- 3. HELPER FUNCTIONS (Moved outside component) ---

/**
 * Gets the ID of the previous level.
 */
function getPreviousLevel(currentLevel: LevelId): LevelId | null {
  const currentIndex = LEVEL_ORDER.indexOf(currentLevel);
  return currentIndex > 0 ? LEVEL_ORDER[currentIndex - 1] : null;
}

/**
 * Calculates the status of a single level.
 */
function getLevelStatus(levelId: LevelId, progress: UserProgress): LevelStatus {
  const levelProgress = progress.levelProgress[levelId] || [];
  const correctAnswers = levelProgress.filter(Boolean).length;
  const allQuestionsAnswered = levelProgress.length >= TOTAL_QUESTIONS_PER_LEVEL;
  const hasMinimumScore = correctAnswers >= MIN_SCORE_TO_PASS;
  const completed = allQuestionsAnswered && hasMinimumScore;

  // Check if level is unlocked
  let unlocked = levelId === 'beginner';
  if (levelId !== 'beginner') {
    const previousLevelId = getPreviousLevel(levelId);
    if (previousLevelId) {
      const prevLevelProgress = progress.levelProgress[previousLevelId] || [];
      const prevCorrectAnswers = prevLevelProgress.filter(Boolean).length;
      unlocked = prevCorrectAnswers >= MIN_SCORE_TO_PASS;
    }
  }

  const current = progress.currentLevel === levelId;

  return { completed, unlocked, current, correctAnswers, allQuestionsAnswered, hasMinimumScore };
}


// --- 4. EXTRACTED LEVEL CARD COMPONENT ---

const LevelCard = React.memo(({ level, colors, onSelect }: LevelCardProps) => {
  const {
    id,
    name,
    description,
    icon: Icon,
    completed,
    unlocked,
    current,
    correctAnswers,
    allQuestionsAnswered,
    hasMinimumScore
  } = level;

  const buttonText = current ? 'Continue' : completed ? 'Review' : 'Start';
  const statusText = completed
    ? 'Completed'
    : allQuestionsAnswered && !hasMinimumScore
    ? `Need ${MIN_SCORE_TO_PASS - correctAnswers} more correct`
    : unlocked
    ? 'Available'
    : 'Locked';

  const handleSelect = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation(); // Stop propagation if called from the button
    if (unlocked) {
      onSelect(id);
    }
  }, [id, onSelect, unlocked]);

  return (
    <div
      key={id}
      role="button"
      tabIndex={unlocked ? 0 : -1}
      aria-disabled={!unlocked}
      aria-label={`${buttonText} ${name} level: ${description}`}
      className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6 transition-all duration-200 ${
        unlocked ? 'hover:shadow-lg cursor-pointer' : 'opacity-60'
      } ${current ? 'ring-2 ring-blue-500' : ''}`}
      onClick={() => handleSelect()} // Main card click
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect()}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon className={`w-8 h-8 ${colors.text}`} />
          <div>
            <h3 className={`text-xl font-bold ${colors.text}`}>{name}</h3>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {completed && <CheckCircle className="w-6 h-6 text-blue-500" aria-label="Level completed" />}
          {!unlocked && <Lock className="w-6 h-6 text-gray-400" aria-label="Level locked" />}
          {current && (
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" aria-label="Current level" />
          )}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-600">{correctAnswers} / {TOTAL_QUESTIONS_PER_LEVEL}</span>
        </div>
        <div
          className="w-full bg-gray-200 rounded-full h-2"
          role="progressbar"
          aria-valuenow={correctAnswers}
          aria-valuemin={0}
          aria-valuemax={TOTAL_QUESTIONS_PER_LEVEL}
          aria-label={`${name} level progress`}
        >
          <div
            className={`h-2 ${colors.progress} rounded-full transition-all duration-500`}
            style={{ width: `${(correctAnswers / TOTAL_QUESTIONS_PER_LEVEL) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-xs text-gray-500">
          {statusText}
        </div>
        {unlocked && (
          <button
            className={`${colors.button} text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors`}
            onClick={handleSelect} // Button click
            aria-label={`${buttonText} ${name} level`}
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
});

// --- 5. CLEANED DASHBOARD COMPONENT ---

export function Dashboard({ progress, onLevelSelect }: DashboardProps) {
  
  // Memoize the calculation of level statuses.
  // This array is only re-calculated when 'progress' changes.
  const levelsWithStatus = useMemo(() => {
    return LEVELS.map(level => {
      const status = getLevelStatus(level.id, progress);
      return { ...level, ...status };
    });
  }, [progress]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Progressive Quiz Dashboard</h1>
          <p className="text-gray-600">Welcome back, <span className="font-semibold">{progress.username}</span>!</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {levelsWithStatus.map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              colors={COLOR_CLASSES[level.color]}
              onSelect={onLevelSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}