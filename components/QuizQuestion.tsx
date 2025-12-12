'use client'

import { motion } from 'framer-motion'
import { Question } from '@/lib/questions'

interface QuizQuestionProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: number | null;
  onOptionSelect: (optionIndex: number) => void;
  onNext: () => void;
}

export default function QuizQuestion({
  question,
  currentIndex,
  totalQuestions,
  selectedOption,
  onOptionSelect,
  onNext
}: QuizQuestionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="quiz-container"
    >
      <div className="best-luck">Best of Luck!</div>
      <div className="progress">{currentIndex + 1}/{totalQuestions}</div>
      
      <motion.h1 
        className="title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Test Your <em>Knowledge</em>
      </motion.h1>
      
      <motion.p 
        className="subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Answer all questions to see your results
      </motion.p>
      
      <div className="divider"></div>
      
      <motion.div 
        className="question-container"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="question-number">{currentIndex + 1}. {question.question}</div>
      </motion.div>
      
      <div className="options" role="radiogroup" aria-labelledby="question">
        {question.options.map((option, index) => (
          <motion.button
            key={index}
            className={`option ${selectedOption === index ? 'selected' : ''}`}
            onClick={() => onOptionSelect(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOptionSelect(index);
              }
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            role="radio"
            aria-checked={selectedOption === index}
            tabIndex={0}
          >
            {option}
          </motion.button>
        ))}
      </div>
      
      <motion.button
        className="next-btn"
        onClick={onNext}
        disabled={selectedOption === null}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: selectedOption !== null ? 1.05 : 1 }}
        whileTap={{ scale: selectedOption !== null ? 0.95 : 1 }}
        aria-label="Next question"
      >
        Next
      </motion.button>
      
      <div className="emoji" role="img" aria-label="Smiling face">😊</div>
    </motion.div>
  )
}