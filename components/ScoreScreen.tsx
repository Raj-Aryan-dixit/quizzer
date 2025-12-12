'use client'

import { motion } from 'framer-motion'

interface ScoreScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ScoreScreen({ score, totalQuestions, onRestart }: ScoreScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="quiz-container"
    >
      <div className="keep-learning">Keep Learning!</div>
      
      <div className="score-container">
        <motion.div 
          className="score-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Your Final score is
        </motion.div>
        
        <motion.div 
          className="final-score"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            delay: 0.5, 
            type: "spring", 
            stiffness: 200, 
            damping: 10 
          }}
          role="status"
          aria-live="polite"
          aria-label={`Your final score is ${percentage} percent`}
        >
          {percentage}<span className="percentage">%</span>
        </motion.div>
        
        <motion.button
          className="restart-btn"
          onClick={onRestart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Start quiz again"
        >
          Start Again
        </motion.button>
      </div>
    </motion.div>
  )
}