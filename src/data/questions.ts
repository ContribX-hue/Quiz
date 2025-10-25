import { Question } from '../types';

export const questionData = {
  beginner: [
    {
      id: 'b1',
      text: 'Which of the following is the correct way to declare a variable in C?',
      type: 'single',
      options: [
        'var x = 10;',
        'int x = 10;',
        'x = 10;',
        'declare x = 10;'
      ],
      correctAnswers: [1]
    },
    {
      id: 'b2',
      text: 'In Python, which data types are mutable? (Select all that apply)',
      type: 'multiple',
      options: [
        'List',
        'Tuple',
        'Dictionary',
        'String',
        'Set'
      ],
      correctAnswers: [0, 2, 4]
    },
    {
      id: 'b3',
      text: 'What is the correct syntax for a for loop in C?',
      type: 'single',
      options: [
        'for (i = 0; i < 10; i++)',
        'for i in range(10):',
        'for (int i = 0; i < 10; i++)',
        'for i = 0 to 10'
      ],
      correctAnswers: [2]
    },
    {
      id: 'b4',
      text: 'Which Python function is used to get the length of a list?',
      type: 'single',
      options: [
        'length()',
        'size()',
        'len()',
        'count()'
      ],
      correctAnswers: [2]
    },
    {
      id: 'b5',
      text: 'What are valid ways to create a function in Python? (Select all that apply)',
      type: 'multiple',
      options: [
        'def function_name():',
        'function function_name() {}',
        'lambda x: x + 1',
        'def function_name(param):'
      ],
      correctAnswers: [0, 2, 3]
    }
  ] as Question[],

  intermediate: [
    {
      id: 'i1',
      text: 'Which ES6 feature allows you to extract values from arrays or objects?',
      type: 'single',
      options: [
        'Spread operator',
        'Destructuring',
        'Template literals',
        'Arrow functions'
      ],
      correctAnswers: [1]
    },
    {
      id: 'i2',
      text: 'Which methods can be used to select DOM elements in JavaScript? (Select all that apply)',
      type: 'multiple',
      options: [
        'document.getElementById()',
        'document.querySelector()',
        'document.getElementsByClassName()',
        'document.querySelectorAll()'
      ],
      correctAnswers: [0, 1, 2, 3]
    },
    {
      id: 'i3',
      text: 'In Java, what keyword is used to inherit from a class?',
      type: 'single',
      options: [
        'implements',
        'extends',
        'inherits',
        'super'
      ],
      correctAnswers: [1]
    },
    {
      id: 'i4',
      text: 'What are characteristics of polymorphism in OOP? (Select all that apply)',
      type: 'multiple',
      options: [
        'Method overriding',
        'Method overloading',
        'Same interface, different implementations',
        'Multiple inheritance'
      ],
      correctAnswers: [0, 1, 2]
    },
    {
      id: 'i5',
      text: 'Which JavaScript method creates a new array with all elements that pass a test?',
      type: 'single',
      options: [
        'map()',
        'filter()',
        'reduce()',
        'forEach()'
      ],
      correctAnswers: [1]
    }
  ] as Question[],

  advanced: [
    {
      id: 'a1',
      text: 'Which TypeScript utility type makes all properties optional?',
      type: 'single',
      options: [
        'Required<T>',
        'Partial<T>',
        'Pick<T, K>',
        'Omit<T, K>'
      ],
      correctAnswers: [1]
    },
    {
      id: 'a2',
      text: 'Which React hooks manage component state and lifecycle? (Select all that apply)',
      type: 'multiple',
      options: [
        'useState',
        'useEffect',
        'useContext',
        'useReducer',
        'useMemo'
      ],
      correctAnswers: [0, 1, 3]
    },
    {
      id: 'a3',
      text: 'In Node.js, what is the correct way to import a module using ES6 syntax?',
      type: 'single',
      options: [
        'const fs = require("fs")',
        'import fs from "fs"',
        'import * as fs from "fs"',
        'import { fs } from "fs"'
      ],
      correctAnswers: [2]
    },
    {
      id: 'a4',
      text: 'Which are valid ways to handle asynchronous operations in JavaScript? (Select all that apply)',
      type: 'multiple',
      options: [
        'Callbacks',
        'Promises',
        'async/await',
        'Generators'
      ],
      correctAnswers: [0, 1, 2, 3]
    },
    {
      id: 'a5',
      text: 'What does the useEffect hook\'s dependency array control?',
      type: 'single',
      options: [
        'When the component mounts',
        'When the effect runs',
        'What values the effect can access',
        'When the component unmounts'
      ],
      correctAnswers: [1]
    }
  ] as Question[],

  master: [
    {
      id: 'm1',
      text: 'Which SQL clause is used to filter groups of rows?',
      type: 'single',
      options: [
        'WHERE',
        'HAVING',
        'GROUP BY',
        'ORDER BY'
      ],
      correctAnswers: [1]
    },
    {
      id: 'm2',
      text: 'Which React optimization techniques prevent unnecessary re-renders? (Select all that apply)',
      type: 'multiple',
      options: [
        'React.memo',
        'useMemo',
        'useCallback',
        'useState',
        'PureComponent'
      ],
      correctAnswers: [0, 1, 2, 4]
    },
    {
      id: 'm3',
      text: 'In Next.js, what does SSG stand for?',
      type: 'single',
      options: [
        'Server-Side Generation',
        'Static Site Generation',
        'Server-Side Rendering',
        'Single Site Generation'
      ],
      correctAnswers: [1]
    },
    {
      id: 'm4',
      text: 'Which Django REST framework components handle API requests? (Select all that apply)',
      type: 'multiple',
      options: [
        'Serializers',
        'ViewSets',
        'Models',
        'Permissions'
      ],
      correctAnswers: [0, 1, 3]
    },
    {
      id: 'm5',
      text: 'In Express.js, what is middleware used for?',
      type: 'single',
      options: [
        'Database connections only',
        'Processing requests and responses',
        'Template rendering only',
        'Static file serving only'
      ],
      correctAnswers: [1]
    }
  ] as Question[]
,
  // Cricket quiz - suggested/sports category
  cricket: [
    {
      id: 'c1',
      text: 'How many players are there in a cricket team on the field?',
      type: 'single',
      options: ['9', '10', '11', '12'],
      correctAnswers: [2]
    },
    {
      id: 'c2',
      text: 'Which of the following is NOT a way to get out in cricket?',
      type: 'single',
      options: ['Bowled', 'Stumped', 'Throw-out', 'Run out'],
      correctAnswers: [2]
    },
    {
      id: 'c3',
      text: 'What is a duck in cricket?',
      type: 'single',
      options: ['Zero runs', 'One run', 'Two runs', 'A fielding position'],
      correctAnswers: [0]
    },
    {
      id: 'c4',
      text: 'Which equipment is used by the bowler to throw the ball?',
      type: 'single',
      options: ['Bat', 'Ball', 'Helmet', 'Gloves'],
      correctAnswers: [1]
    },
    {
      id: 'c5',
      text: 'Which format typically has 20 overs per side?',
      type: 'single',
      options: ['Test', 'ODI', 'T20', 'County'],
      correctAnswers: [2]
    }
  ] as Question[],

  sports: [
    {
      id: 's1',
      text: 'How many players are there in a basketball team on the court?',
      type: 'single',
      options: ['5', '6', '7', '9'],
      correctAnswers: [0]
    },
    {
      id: 's2',
      text: 'Which sport uses terms like “love” and “deuce”?',
      type: 'single',
      options: ['Badminton', 'Tennis', 'Squash', 'Table Tennis'],
      correctAnswers: [1]
    },
    {
      id: 's3',
      text: 'In which sport would you perform a slam dunk?',
      type: 'single',
      options: ['Basketball', 'Volleyball', 'Handball', 'Netball'],
      correctAnswers: [0]
    },
    {
      id: 's4',
      text: 'Which equipment is essential in ice hockey?',
      type: 'single',
      options: ['Puck', 'Shuttlecock', 'Ball', 'Quoit'],
      correctAnswers: [0]
    },
    {
      id: 's5',
      text: 'Which country originated the sport of table tennis?',
      type: 'single',
      options: ['USA', 'China', 'England', 'Germany'],
      correctAnswers: [2]
    }
  ] as Question[]
,

  // General Knowledge for Kids — simple, fun questions
  'gk-kids': [
    {
      id: 'gk1',
      text: 'Which planet is known as the Red Planet?',
      type: 'single',
      options: ['Earth', 'Mars', 'Jupiter', 'Venus'],
      correctAnswers: [1]
    },
    {
      id: 'gk2',
      text: 'Which animal is known as the King of the Jungle?',
      type: 'single',
      options: ['Elephant', 'Tiger', 'Lion', 'Giraffe'],
      correctAnswers: [2]
    },
    {
      id: 'gk3',
      text: 'What color do you get when you mix red and white?',
      type: 'single',
      options: ['Purple', 'Pink', 'Orange', 'Brown'],
      correctAnswers: [1]
    },
    {
      id: 'gk4',
      text: 'Which of the following is a flying animal?',
      type: 'multiple',
      options: ['Penguin', 'Eagle', 'Ostrich', 'Bat'],
      correctAnswers: [1, 3]
    },
    {
      id: 'gk5',
      text: 'How many legs does a spider have?',
      type: 'single',
      options: ['6', '8', '10', '12'],
      correctAnswers: [1]
    }
  ] as Question[]
};