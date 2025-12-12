'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import QuizQuestion from '@/components/QuizQuestion'
import ScoreScreen from '@/components/ScoreScreen'
import { Question, getRandomQuestions } from '@/lib/questions'

export default function Home() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize quiz with random questions
    const randomQuestions = getRandomQuestions(5);
    setQuestions(randomQuestions);
    setIsLoading(false);
  }, []);

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    // Check if answer is correct
    if (selectedOption === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }

    // Move to next question or show results
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    const randomQuestions = getRandomQuestions(5);
    setQuestions(randomQuestions);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowScore(false);
  };

  if (isLoading) {
    return (
      <div className="quiz-container">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '24px', color: '#7f8c8d' }}>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <main role="main">
      <AnimatePresence mode="wait">
        {showScore ? (
          <ScoreScreen
            key="score"
            score={score}
            totalQuestions={questions.length}
            onRestart={handleRestart}
          />
        ) : (
          <QuizQuestion
            key={currentQuestionIndex}
            question={questions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedOption={selectedOption}
            onOptionSelect={handleOptionSelect}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </main>
  );
}