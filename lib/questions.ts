export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "How many legs does a spider have?",
    options: ["6", "8", "10"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What color do you get when you mix red and blue?",
    options: ["Green", "Purple", "Orange"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Mercury", "Earth"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "What is 2 + 2?",
    options: ["3", "4", "5"],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Lion", "Elephant"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "How many days are there in a week?",
    options: ["6", "7", "8"],
    correctAnswer: 1
  }
];

export function getRandomQuestions(count: number = 5): Question[] {
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}