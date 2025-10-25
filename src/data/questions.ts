import { Question } from '../types';

export const questions: Question[] = [
  // GENERAL KNOWLEDGE
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    category: "general",
    difficulty: "easy",
    explanation: "Paris is the capital and most populous city of France.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    category: "general",
    difficulty: "easy",
    explanation: "Mars appears red due to iron oxide (rust) on its surface.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 3,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctAnswer: 2,
    category: "general",
    difficulty: "medium",
    explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century.",
    points: 20,
    timeLimit: 20
  },

  // SCIENCE
  {
    id: 4,
    question: "What is the speed of light?",
    options: ["299,792 km/s", "150,000 km/s", "400,000 km/s", "250,000 km/s"],
    correctAnswer: 0,
    category: "science",
    difficulty: "medium",
    explanation: "Light travels at approximately 299,792 kilometers per second in a vacuum.",
    points: 20,
    timeLimit: 20
  },
  {
    id: 5,
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    category: "science",
    difficulty: "easy",
    explanation: "Au comes from the Latin word 'aurum' meaning gold.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 6,
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
    correctAnswer: 2,
    category: "science",
    difficulty: "easy",
    explanation: "Mitochondria generate most of the cell's supply of ATP (energy).",
    points: 10,
    timeLimit: 15
  },
  {
    id: 7,
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    correctAnswer: 2,
    category: "science",
    difficulty: "easy",
    explanation: "Diamond is the hardest known natural material on Earth.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 8,
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    correctAnswer: 1,
    category: "science",
    difficulty: "easy",
    explanation: "Water boils at 100°C (212°F) at sea level atmospheric pressure.",
    points: 10,
    timeLimit: 15
  },

  // HISTORY
  {
    id: 9,
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
    category: "history",
    difficulty: "medium",
    explanation: "World War II ended in 1945 with the surrender of Germany and Japan.",
    points: 20,
    timeLimit: 20
  },
  {
    id: 10,
    question: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
    correctAnswer: 1,
    category: "history",
    difficulty: "easy",
    explanation: "George Washington served as the first President from 1789 to 1797.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 11,
    question: "Which ancient wonder is still standing?",
    options: ["Colossus of Rhodes", "Hanging Gardens", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
    correctAnswer: 2,
    category: "history",
    difficulty: "medium",
    explanation: "The Great Pyramid of Giza is the only ancient wonder still in existence.",
    points: 20,
    timeLimit: 20
  },

  // SPORTS
  {
    id: 12,
    question: "How many players are on a soccer team?",
    options: ["9", "10", "11", "12"],
    correctAnswer: 2,
    category: "sports",
    difficulty: "easy",
    explanation: "A soccer team has 11 players on the field, including the goalkeeper.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 13,
    question: "Which country won the FIFA World Cup 2018?",
    options: ["Brazil", "Germany", "France", "Argentina"],
    correctAnswer: 2,
    category: "sports",
    difficulty: "medium",
    explanation: "France won the 2018 FIFA World Cup held in Russia.",
    points: 20,
    timeLimit: 20
  },
  {
    id: 14,
    question: "In which sport would you perform a slam dunk?",
    options: ["Volleyball", "Basketball", "Tennis", "Baseball"],
    correctAnswer: 1,
    category: "sports",
    difficulty: "easy",
    explanation: "A slam dunk is a basketball move where a player jumps and scores by pushing the ball through the basket.",
    points: 10,
    timeLimit: 15
  },

  // TECHNOLOGY
  {
    id: 15,
    question: "Who is known as the father of computers?",
    options: ["Steve Jobs", "Bill Gates", "Charles Babbage", "Alan Turing"],
    correctAnswer: 2,
    category: "technology",
    difficulty: "medium",
    explanation: "Charles Babbage designed the first mechanical computer in the 19th century.",
    points: 20,
    timeLimit: 20
  },
  {
    id: 16,
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
    correctAnswer: 0,
    category: "technology",
    difficulty: "easy",
    explanation: "HTML (Hyper Text Markup Language) is the standard markup language for web pages.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 17,
    question: "What year was the first iPhone released?",
    options: ["2005", "2006", "2007", "2008"],
    correctAnswer: 2,
    category: "technology",
    difficulty: "medium",
    explanation: "Apple released the first iPhone on June 29, 2007.",
    points: 20,
    timeLimit: 20
  },

  // GEOGRAPHY
  {
    id: 18,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3,
    category: "geography",
    difficulty: "easy",
    explanation: "The Pacific Ocean is the largest and deepest ocean, covering about 63 million square miles.",
    points: 10,
    timeLimit: 15
  },
  {
    id: 19,
    question: "Which is the longest river in the world?",
    options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
    correctAnswer: 1,
    category: "geography",
    difficulty: "medium",
    explanation: "The Nile River in Africa is approximately 6,650 km long, making it the longest river.",
    points: 20,
    timeLimit: 20
  },
  {
    id: 20,
    question: "How many continents are there?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2,
    category: "geography",
    difficulty: "easy",
    explanation: "There are 7 continents: Africa, Antarctica, Asia, Europe, North America, Australia (Oceania), and South America.",
    points: 10,
    timeLimit: 15
  }
];

export const getCategoryIcon = (category: string): string => {
  const icons: Record<string, string> = {
    general: '🎯',
    science: '🔬',
    history: '📜',
    sports: '⚽',
    technology: '💻',
    geography: '🌍'
  };
  return icons[category] || '❓';
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    general: 'var(--color-bg-1)',
    science: 'var(--color-bg-3)',
    history: 'var(--color-bg-4)',
    sports: 'var(--color-bg-2)',
    technology: 'var(--color-bg-5)',
    geography: 'var(--color-bg-8)'
  };
  return colors[category] || 'var(--color-bg-1)';
};
