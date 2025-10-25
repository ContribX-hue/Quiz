import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { QuestionCard } from './QuestionCard';
import { questionData } from '../data/questions';
import { validateAnswer, getNextLevel } from '../utils/validation';
import { UserProgress } from '../types';
import { ResultsModal } from './ResultsModal';

interface QuizProps {
  level: string;
  progress: UserProgress;
  onUpdateProgress: (updates: Partial<UserProgress>) => void;
  onBackToDashboard: () => void;
  onLevelComplete: () => void;
  onReset: () => void;
}

export function Quiz({ 
  level, 
  progress, 
  onUpdateProgress, 
  onBackToDashboard, 
  onLevelComplete,
  onReset 
}: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showScoreboard, setShowScoreboard] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question

  const questions = questionData[level as keyof typeof questionData];
  const currentQuestion = questions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (showResult) return; // pause timer when question is answered

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleNextQuestion();
          return 30; // reset for next question
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, showResult]);

  // Reset question index when level changes
  useEffect(() => {
    setCurrentQuestionIndex(0);
    setTimeLeft(30);
  }, [level]);

  const handleAnswer = (answers: number[]) => {
    const correct = validateAnswer(answers, currentQuestion.correctAnswers);
    setIsCorrect(correct);
    setShowResult(true);

    const updatedLevelProgress = { ...progress.levelProgress };
    if (!updatedLevelProgress[level]) {
      updatedLevelProgress[level] = Array(questions.length).fill(false);
    }
    updatedLevelProgress[level][currentQuestionIndex] = correct;

    const allQuestionsAnswered = updatedLevelProgress[level].every(answer => answer !== undefined);
    let completedLevels = [...progress.completedLevels];
    if (allQuestionsAnswered && !completedLevels.includes(level)) {
      completedLevels.push(level);
    }

    onUpdateProgress({
      levelProgress: updatedLevelProgress,
      completedLevels
    });

    if (currentQuestionIndex === questions.length - 1 && allQuestionsAnswered) {
      setTimeout(() => setShowScoreboard(true), 800);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowResult(false);
      setIsCorrect(false);
      setTimeLeft(30);
    }
  };

  const correctAnswers = progress.levelProgress[level].filter(Boolean).length;
  const totalAnswered = progress.levelProgress[level]?.length ?? 0;
  const progressPercentage = (correctAnswers / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBackToDashboard}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <button
            onClick={() => setShowResetDialog(true)}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset Progress</span>
          </button>
        </div>

        {/* Progress Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-800 capitalize">{level} Level</h1>
            <div className="text-gray-600">
              {correctAnswers} of {questions.length} correct ({totalAnswered} answered)
            </div>
          </div>
          
          <div className="mb-2 text-sm text-gray-600">
            Complete all questions to finish this level
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${
                correctAnswers >= 3 ? 'bg-blue-500' : 'bg-orange-400'
              }`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          level={level}
          onAnswer={handleAnswer}
          showResult={showResult}
          isCorrect={isCorrect}
          timeLeft={timeLeft} // ⬅ Pass timer prop
        />

        {/* Navigation */}
        {showResult && currentQuestionIndex < questions.length - 1 && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNextQuestion}
              className={`py-3 px-6 rounded-lg font-semibold transition-colors 
                ${isCorrect ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-orange-500 text-white hover:bg-orange-600'}`}
            >
              Next Question
            </button>
          </div>
        )}

        {/* Scoreboard Modal */}
        {showScoreboard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl text-center">
              <h2 className="text-3xl font-bold mb-4">Level Complete!</h2>
              <div className="text-6xl font-bold mb-2 text-blue-600">{correctAnswers} / {questions.length}</div>
              <div className="text-gray-600 mb-6">Correct Answers</div>
              <div className="mb-6">
                <span className="text-lg font-semibold">{progress.username}</span>, you scored <span className="font-bold">{correctAnswers}</span> out of <span className="font-bold">{questions.length}</span> in the <span className="capitalize">{level}</span> level.
              </div>
              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => {
                    setShowScoreboard(false);
                    onBackToDashboard();
                    onLevelComplete();
                  }}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Back to Dashboard
                </button>
                <button
                  onClick={() => {
                    setShowScoreboard(false);
                    setCurrentQuestionIndex(0);
                    setShowResult(false);
                    setIsCorrect(false);
                  }}
                  className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Retry Level
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reset Confirmation Dialog */}
      {showResetDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Reset Progress?</h3>
            <p className="text-gray-600 mb-6">
              This will clear all your progress and you'll need to start from the beginning. This action cannot be undone.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowResetDialog(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onReset();
                  setShowResetDialog(false);
                }}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
