import React from 'react';
import { Lock, CheckCircle, PlayCircle, Trophy, Award } from 'lucide-react';
import { UserProgress } from '../types';

interface DashboardProps {
  progress: UserProgress;
  onLevelSelect: (level: string) => void;
}

// Level configuration - easier to maintain
const LEVEL_CONFIG = [
  { 
    id: 'beginner', 
    name: 'Beginner', 
    description: 'C basics & Python fundamentals',
    color: 'green' as const,
    icon: PlayCircle,
    requiredScore: 3,
    totalQuestions: 5
  },
  { 
    id: 'intermediate', 
    name: 'Intermediate', 
    description: 'JavaScript ES6+ & Java OOP',
    color: 'blue' as const,
    icon: PlayCircle,
    requiredScore: 3,
    totalQuestions: 5
  },
  { 
    id: 'advanced', 
    name: 'Advanced', 
    description: 'TypeScript, React & Node.js',
    color: 'purple' as const,
    icon: Award,
    requiredScore: 3,
    totalQuestions: 5
  },
  { 
    id: 'master', 
    name: 'Master', 
    description: 'SQL, React optimization & frameworks',
    color: 'red' as const,
    icon: Trophy,
    requiredScore: 3,
    totalQuestions: 5
  }
] as const;

const COLOR_CLASSES = {
  green: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-200 dark:border-green-700',
    text: 'text-green-800 dark:text-green-300',
    button: 'bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600',
    progress: 'bg-green-500'
  },
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-700',
    text: 'text-blue-800 dark:text-blue-300',
    button: 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600',
    progress: 'bg-blue-500'
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    border: 'border-purple-200 dark:border-purple-700',
    text: 'text-purple-800 dark:text-purple-300',
    button: 'bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600',
    progress: 'bg-purple-500'
  },
  red: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-700',
    text: 'text-red-800 dark:text-red-300',
    button: 'bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600',
    progress: 'bg-red-500'
  }
} as const;

export function Dashboard({ progress, onLevelSelect }: DashboardProps) {
  // Memoized level order for performance
  const levelOrder = React.useMemo(() => LEVEL_CONFIG.map(l => l.id), []);

  const getPreviousLevel = React.useCallback((currentLevel: string): string => {
    const currentIndex = levelOrder.indexOf(currentLevel);
    return currentIndex > 0 ? levelOrder[currentIndex - 1] : '';
  }, [levelOrder]);

  const getLevelStatus = React.useCallback((levelId: string, totalQuestions: number, requiredScore: number) => {
    // Initialize level progress if it doesn't exist
    const levelProgress = progress.levelProgress[levelId] || [];
    
    const correctAnswers = levelProgress.filter(Boolean).length;
    const answeredQuestions = levelProgress.filter(answer => answer !== undefined).length;
    const allQuestionsAnswered = levelProgress.length === totalQuestions && 
                                  levelProgress.every(answer => answer !== undefined);
    const hasMinimumScore = correctAnswers >= requiredScore;
    const completed = allQuestionsAnswered && hasMinimumScore;
    
    // Determine if level is unlocked
    let unlocked = levelId === 'beginner';
    if (levelId !== 'beginner') {
      const previousLevel = getPreviousLevel(levelId);
      if (previousLevel && progress.levelProgress[previousLevel]) {
        const prevCorrectAnswers = progress.levelProgress[previousLevel].filter(Boolean).length;
        unlocked = prevCorrectAnswers >= requiredScore;
      }
    }
    
    const current = progress.currentLevel === levelId;
    const progressPercentage = (correctAnswers / totalQuestions) * 100;

    return { 
      completed, 
      unlocked, 
      current, 
      correctAnswers, 
      answeredQuestions,
      allQuestionsAnswered, 
      hasMinimumScore,
      progressPercentage,
      remainingRequired: Math.max(0, requiredScore - correctAnswers)
    };
  }, [progress, getPreviousLevel]);

  const getStatusText = (status: ReturnType<typeof getLevelStatus>, requiredScore: number) => {
    if (status.completed) return 'Completed ✓';
    if (!status.unlocked) return 'Locked';
    if (status.allQuestionsAnswered && !status.hasMinimumScore) {
      return `Need ${status.remainingRequired} more correct`;
    }
    if (status.answeredQuestions > 0) {
      return `${status.answeredQuestions} / 5 answered`;
    }
    return 'Ready to start';
  };

  const getButtonText = (status: ReturnType<typeof getLevelStatus>) => {
    if (status.current && status.answeredQuestions > 0) return 'Continue';
    if (status.completed) return 'Review';
    return 'Start';
  };

  // Calculate overall progress
  const totalCorrect = React.useMemo(() => {
    return Object.values(progress.levelProgress).reduce((sum, level) => {
      return sum + (level?.filter(Boolean).length || 0);
    }, 0);
  }, [progress.levelProgress]);

  const totalQuestions = LEVEL_CONFIG.reduce((sum, level) => sum + level.totalQuestions, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Progressive Quiz Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome back, <span className="font-semibold text-blue-600 dark:text-blue-400">{progress.username}</span>!
          </p>
          
          {/* Overall Progress Card */}
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 max-w-md mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Progress</span>
              <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {totalCorrect} / {totalQuestions}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                className="h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${(totalCorrect / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Level Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {LEVEL_CONFIG.map((level) => {
            const status = getLevelStatus(level.id, level.totalQuestions, level.requiredScore);
            const colors = COLOR_CLASSES[level.color];
            const Icon = level.icon;

            return (
              <div
                key={level.id}
                className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6 transition-all duration-200 ${
                  status.unlocked ? 'hover:shadow-xl hover:scale-[1.02] cursor-pointer' : 'opacity-60 cursor-not-allowed'
                } ${status.current ? 'ring-4 ring-blue-500 ring-offset-2' : ''}`}
                onClick={() => status.unlocked && onLevelSelect(level.id)}
                role="button"
                tabIndex={status.unlocked ? 0 : -1}
                aria-label={`${level.name} level - ${getStatusText(status, level.requiredScore)}`}
                onKeyDown={(e) => {
                  if (status.unlocked && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onLevelSelect(level.id);
                  }
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${colors.button} bg-opacity-10`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold ${colors.text}`}>{level.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{level.description}</p>
                    </div>
                  </div>
                  
                  {/* Status Icons */}
                  <div className="flex items-center space-x-2">
                    {status.completed && (
                      <div className="bg-green-100 dark:bg-green-900 p-1 rounded-full">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                    )}
                    {!status.unlocked && (
                      <div className="bg-gray-100 dark:bg-gray-700 p-1 rounded-full">
                        <Lock className="w-5 h-5 text-gray-400" />
                      </div>
                    )}
                    {status.current && (
                      <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {status.correctAnswers} / {level.totalQuestions}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 ${colors.progress} rounded-full transition-all duration-500 ease-out`}
                      style={{ width: `${status.progressPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center">
                  <div className="text-xs font-medium text-gray-600 dark:text-gray-400">
                    {getStatusText(status, level.requiredScore)}
                  </div>
                  {status.unlocked && (
                    <button
                      className={`${colors.button} text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onLevelSelect(level.id);
                      }}
                      aria-label={`${getButtonText(status)} ${level.name} level`}
                    >
                      {getButtonText(status)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}