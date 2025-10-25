import React, { useState, useEffect } from 'react';
import { User, X, CheckCircle, AlertCircle } from 'lucide-react';

interface UsernameModalProps {
  onSubmit: (username: string) => void;
  onClose?: () => void;
  darkMode?: boolean;
}

export function UsernameModal({ onSubmit, onClose, darkMode = false }: UsernameModalProps) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [touched, setTouched] = useState(false);

  // Animation on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const validateUsername = (value: string): string => {
    const trimmedUsername = value.trim();
    
    if (trimmedUsername.length === 0) {
      return '';
    }
    
    if (trimmedUsername.length < 2) {
      return 'Username must be at least 2 characters long';
    }
    
    if (trimmedUsername.length > 20) {
      return 'Username must be less than 20 characters';
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(trimmedUsername)) {
      return 'Only letters, numbers, hyphens, and underscores allowed';
    }

    if (/^\d/.test(trimmedUsername)) {
      return 'Username cannot start with a number';
    }
    
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUsername = username.trim();
    
    const validationError = validateUsername(trimmedUsername);
    if (validationError) {
      setError(validationError);
      return;
    }
    
    // Save to localStorage
    localStorage.setItem('quizUsername', trimmedUsername);
    
    onSubmit(trimmedUsername);
  };

  const handleClose = () => {
    if (onClose) {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsername(value);
    setTouched(true);
    
    const validationError = validateUsername(value);
    setError(validationError);
  };

  const isValid = username.trim().length >= 2 && !error;
  const charCount = username.length;
  const maxChars = 20;

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center z-50 px-4 transition-all duration-300 ${
        isVisible ? 'bg-black bg-opacity-50 backdrop-blur-sm' : 'bg-transparent'
      }`}
      onClick={handleClose}
    >
      <div 
        className={`${
          darkMode 
            ? 'bg-gray-800 text-white' 
            : 'bg-white text-gray-800'
        } rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all duration-300 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        {onClose && (
          <button
            onClick={handleClose}
            className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
              darkMode 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-white' 
                : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
            }`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="text-center mb-6">
          {/* Animated icon */}
          <div className={`w-16 h-16 ${
            darkMode ? 'bg-blue-900' : 'bg-blue-100'
          } rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-slow`}>
            <User className={`w-8 h-8 ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`} />
          </div>
          
          <h2 className={`text-2xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Welcome to Progressive Quiz
          </h2>
          
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Enter your name to start your coding journey
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={username}
              onChange={handleChange}
              onBlur={() => setTouched(true)}
              placeholder="Enter your username"
              className={`w-full px-4 py-3 pr-10 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500'
                  : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500'
              } ${
                touched && error 
                  ? darkMode 
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                    : 'border-red-300 focus:border-red-500 focus:ring-red-500'
                  : touched && isValid
                  ? darkMode
                    ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                    : 'border-green-300 focus:border-green-500 focus:ring-green-500'
                  : ''
              }`}
              maxLength={maxChars}
              autoFocus
              autoComplete="username"
              aria-invalid={!!error}
              aria-describedby={error ? 'username-error' : undefined}
            />
            
            {/* Validation icon */}
            {touched && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {isValid ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : error ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : null}
              </div>
            )}
            
            {/* Character counter */}
            <div className={`flex justify-between items-center mt-1 text-xs ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <span>
                {error && touched ? (
                  <span id="username-error" className="text-red-500" role="alert">
                    {error}
                  </span>
                ) : (
                  <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}>
                    Letters, numbers, -, _ allowed
                  </span>
                )}
              </span>
              <span className={charCount > maxChars - 5 ? 'text-orange-500 font-semibold' : ''}>
                {charCount}/{maxChars}
              </span>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full py-3 px-6 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all transform hover:scale-105 active:scale-95 ${
              darkMode
                ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
                : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
            }`}
            aria-label="Start quiz"
          >
            Start Quiz
          </button>
        </form>
        
        {/* Info section */}
        <div className={`mt-6 p-4 rounded-lg ${
          darkMode ? 'bg-gray-700' : 'bg-gray-50'
        }`}>
          <div className={`text-xs text-center space-y-1 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <p className="font-semibold">📊 4 levels • 🎯 20 questions • 📈 Progressive difficulty</p>
            <p>Track your progress and compete with others!</p>
          </div>
        </div>

        {/* Tips */}
        <details className={`mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <summary className="text-xs cursor-pointer hover:underline">
            Username tips
          </summary>
          <ul className="text-xs mt-2 space-y-1 list-disc list-inside">
            <li>Choose a memorable name</li>
            <li>2-20 characters long</li>
            <li>Cannot start with numbers</li>
            <li>Use letters, numbers, hyphens, or underscores</li>
          </ul>
        </details>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}