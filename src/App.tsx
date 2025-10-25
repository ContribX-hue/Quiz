import React, { useState, useEffect } from 'react';
import { UsernameModal } from './components/UsernameModal';
import { Dashboard } from './components/Dashboard';
import { Quiz } from './components/Quiz';
import { ResultsModal } from './components/ResultsModal';
import { useQuizProgress, useLocalStorage } from './hooks/useLocalStorage';
import { getNextLevel } from './utils/validation';
import Navbar from './components/Navbar';
import JoinGame from './components/JoinGame';
import ProgressModal from './components/ProgressModal';

type AppState = 'username' | 'dashboard' | 'quiz' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('username');
  const [currentLevel, setCurrentLevel] = useState<string>('beginner');
  const { progress, updateProgress, resetProgress, initializeProgress } = useQuizProgress();
  const [ecoMode, setEcoMode] = useLocalStorage<boolean>('ecoMode', false);
  const [showProgress, setShowProgress] = useState(false);
  const [showJoin, setShowJoin] = useState(false);

  useEffect(() => {
    if (progress && appState === 'username') {
      setAppState('dashboard');
    }
  }, [progress]);

  const handleUsernameSubmit = (username: string) => {
    initializeProgress(username);
    setAppState('dashboard');
  };

  const handleLevelSelect = (level: string) => {
    setCurrentLevel(level);
    updateProgress({ currentLevel: level });
    setAppState('quiz');
  };

  const handleBackToDashboard = () => {
    setAppState('dashboard');
  };

  const handleLevelComplete = () => {
    if (!progress) return;

    // Check if all levels are completed (including GK Kids)
    const allLevelsCompleted = ['beginner', 'intermediate', 'advanced', 'master', 'gk-kids'].every(level =>
      progress.levelProgress[level] && progress.levelProgress[level].length === 5 && progress.levelProgress[level].every(answer => answer !== undefined)
    );

    if (allLevelsCompleted) {
      // Calculate average score across all levels
      const allLevels = ['beginner', 'intermediate', 'advanced', 'master'];
      let totalScore = 0;
      allLevels.forEach(level => {
        const levelAnswers = progress.levelProgress[level];
        const correct = levelAnswers.filter(Boolean).length;
        totalScore += (correct / levelAnswers.length) * 100;
      });
      const averageScore = Math.round(totalScore / allLevels.length);
      updateProgress({ totalScore: averageScore });
      setAppState('results');
    } else {
      // Move to next level if available
      const nextLevel = getNextLevel(currentLevel);
      if (nextLevel) {
        setCurrentLevel(nextLevel);
        updateProgress({ currentLevel: nextLevel });
        setAppState('dashboard');
      } else {
        setAppState('dashboard');
      }
    }
  };

  const handleReset = () => {
    resetProgress();
    setAppState('username');
  };

  const handleRestart = () => {
    resetProgress();
    setAppState('username');
  };

  if (!progress && appState !== 'username') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen relative overflow-hidden ${ecoMode ? 'eco-mode' : 'animated-mode'}`}>
      <div className="animated-gradient absolute inset-0 -z-10" />
      <div className="green-flame absolute inset-0 -z-9 pointer-events-none" />

  <Navbar ecoMode={ecoMode} setEcoMode={setEcoMode} showProgress={showProgress} setShowProgress={setShowProgress} completedCount={progress ? progress.completedLevels.length : 0} showJoin={showJoin} setShowJoin={setShowJoin} />

      {showProgress && (
        <ProgressModal progress={progress} onClose={() => setShowProgress(false)} />
      )}

      <div className="navbar-space">
        {showJoin && (
          <div className="max-w-4xl mx-auto p-4">
            <JoinGame onClose={() => setShowJoin(false)} />
          </div>
        )}
        {appState === 'username' && (
          <UsernameModal onSubmit={handleUsernameSubmit} />
        )}

        {appState === 'dashboard' && progress && (
          <Dashboard
            progress={progress}
            onLevelSelect={handleLevelSelect}
          />
        )}

        {appState === 'quiz' && progress && (
          <Quiz
            level={currentLevel}
            progress={progress}
            onUpdateProgress={updateProgress}
            onBackToDashboard={handleBackToDashboard}
            onLevelComplete={handleLevelComplete}
            onReset={handleReset}
          />
        )}

        {appState === 'results' && progress && (
          <ResultsModal
            score={progress.totalScore}
            username={progress.username}
            onRestart={handleRestart}
            onBackToDashboard={handleBackToDashboard}
          />
        )}
      </div>
    </div>
  );
}

export default App;