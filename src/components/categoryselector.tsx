import React from 'react';
import { motion } from 'framer-motion';
import { Category, Difficulty, QuizSettings } from '../types';
import { getCategoryIcon } from '../data/questions';

interface CategorySelectorProps {
  onStartQuiz: (settings: QuizSettings) => void;
  onBack: () => void;
}

const categories: { value: Category | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All Categories', icon: '🎲' },
  { value: 'general', label: 'General Knowledge', icon: '🎯' },
  { value: 'science', label: 'Science', icon: '🔬' },
  { value: 'history', label: 'History', icon: '📜' },
  { value: 'sports', label: 'Sports', icon: '⚽' },
  { value: 'technology', label: 'Technology', icon: '💻' },
  { value: 'geography', label: 'Geography', icon: '🌍' }
];

const difficulties: { value: Difficulty | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All Levels', color: 'var(--color-primary)' },
  { value: 'easy', label: 'Easy', color: 'var(--color-success)' },
  { value: 'medium', label: 'Medium', color: 'var(--color-warning)' },
  { value: 'hard', label: 'Hard', color: 'var(--color-error)' }
];

export const CategorySelector: React.FC<CategorySelectorProps> = ({ onStartQuiz, onBack }) => {
  const [selectedCategory, setSelectedCategory] = React.useState<Category | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<Difficulty | 'all'>('all');
  const [numberOfQuestions, setNumberOfQuestions] = React.useState(10);
  const [timerEnabled, setTimerEnabled] = React.useState(true);

  const handleStart = () => {
    onStartQuiz({
      category: selectedCategory,
      difficulty: selectedDifficulty,
      numberOfQuestions,
      timerEnabled
    });
  };

  return (
    <div className="container" style={{ maxWidth: '900px', padding: 'var(--space-24)' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-32)' }}>
          <h1 style={{ fontSize: 'var(--font-size-4xl)', marginBottom: 'var(--space-8)', color: 'var(--color-text)' }}>
            🎮 Customize Your Quiz
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-lg)' }}>
            Choose your preferred category, difficulty, and settings
          </p>
        </div>

        {/* Category Selection */}
        <div style={{ marginBottom: 'var(--space-32)' }}>
          <h3 style={{ marginBottom: 'var(--space-16)', color: 'var(--color-text)' }}>📚 Select Category</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-12)' }}>
            {categories.map((cat) => (
              <motion.button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className="btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: 'var(--space-16)',
                  background: selectedCategory === cat.value ? 'var(--color-primary)' : 'var(--color-surface)',
                  color: selectedCategory === cat.value ? 'var(--color-btn-primary-text)' : 'var(--color-text)',
                  border: `2px solid ${selectedCategory === cat.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 'var(--space-8)',
                  fontSize: 'var(--font-size-sm)'
                }}
              >
                <span style={{ fontSize: '2rem' }}>{cat.icon}</span>
                <span>{cat.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div style={{ marginBottom: 'var(--space-32)' }}>
          <h3 style={{ marginBottom: 'var(--space-16)', color: 'var(--color-text)' }}>🎯 Select Difficulty</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 'var(--space-12)' }}>
            {difficulties.map((diff) => (
              <motion.button
                key={diff.value}
                onClick={() => setSelectedDifficulty(diff.value)}
                className="btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: 'var(--space-12) var(--space-16)',
                  background: selectedDifficulty === diff.value ? diff.color : 'var(--color-surface)',
                  color: selectedDifficulty === diff.value ? 'var(--color-btn-primary-text)' : 'var(--color-text)',
                  border: `2px solid ${selectedDifficulty === diff.value ? diff.color : 'var(--color-border)'}`,
                  fontWeight: 'var(--font-weight-semibold)'
                }}
              >
                {diff.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div style={{ marginBottom: 'var(--space-32)' }}>
          <h3 style={{ marginBottom: 'var(--space-16)', color: 'var(--color-text)' }}>⚙️ Quiz Settings</h3>
          
          {/* Number of Questions */}
          <div className="card" style={{ padding: 'var(--space-20)', marginBottom: 'var(--space-16)' }}>
            <label className="form-label">
              Number of Questions: <strong>{numberOfQuestions}</strong>
            </label>
            <input
              type="range"
              min="5"
              max="20"
              value={numberOfQuestions}
              onChange={(e) => setNumberOfQuestions(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--color-primary)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-4)' }}>
              <span>5</span>
              <span>20</span>
            </div>
          </div>

          {/* Timer Toggle */}
          <div className="card" style={{ padding: 'var(--space-20)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="form-label" style={{ marginBottom: 'var(--space-4)' }}>⏱️ Enable Timer</div>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                Time limits per question with bonus points
              </p>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: '60px', height: '34px' }}>
              <input
                type="checkbox"
                checked={timerEnabled}
                onChange={(e) => setTimerEnabled(e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: timerEnabled ? 'var(--color-primary)' : 'var(--color-secondary)',
                transition: '0.4s',
                borderRadius: '34px'
              }}>
                <span style={{
                  position: 'absolute',
                  content: '',
                  height: '26px',
                  width: '26px',
                  left: timerEnabled ? '30px' : '4px',
                  bottom: '4px',
                  backgroundColor: 'white',
                  transition: '0.4s',
                  borderRadius: '50%'
                }} />
              </span>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <button
            onClick={onBack}
            className="btn btn--secondary"
            style={{ flex: 1 }}
          >
            ← Back
          </button>
          <motion.button
            onClick={handleStart}
            className="btn btn--primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ flex: 2, fontSize: 'var(--font-size-lg)', padding: 'var(--space-16)' }}
          >
            🚀 Start Quiz
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
         