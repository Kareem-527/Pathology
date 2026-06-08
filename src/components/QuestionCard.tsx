import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import Confetti from './Confetti';
import { CheckCircle2, XCircle } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onAnswerSelected: (answer: string) => void;
  showResult: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onAnswerSelected,
  showResult
}) => {
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className={`glass-panel p-6 md:p-8 rounded-2xl w-full max-w-3xl mx-auto relative overflow-hidden transition-all duration-300 ${
        showResult && isCorrect ? 'ring-4 ring-app-correct-border/50 shadow-glow-correct' : ''
      } ${
        showResult && !isCorrect && selectedAnswer ? 'ring-4 ring-app-wrong-border/50 shadow-glow-wrong' : ''
      }`}
    >
      {showResult && isCorrect && <Confetti />}

      <h2 className="text-xl md:text-2xl font-semibold mb-8 text-app-text leading-relaxed">
        {question.text}
      </h2>

      <motion.div 
        className="space-y-3"
        animate={showResult && !isCorrect && selectedAnswer ? { x: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {question.options.map((option, idx) => {
          const isSelected = selectedAnswer === option;
          const isActuallyCorrect = option === question.correctAnswer;
          
          let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex justify-between items-center outline-none ";
          
          if (!showResult) {
            btnClass += isSelected 
              ? "border-app-selected-border bg-app-selected-bg text-app-primary"
              : "border-app-border hover:border-app-secondary hover:bg-app-hover bg-app-card text-app-text";
          } else {
            // Show result state
            if (isActuallyCorrect) {
              btnClass += "border-app-correct-border bg-app-correct-bg text-app-success scale-[1.02] shadow-sm ";
            } else if (isSelected && !isCorrect) {
              btnClass += "border-app-wrong-border bg-app-wrong-bg text-app-error ";
            } else {
              btnClass += "border-app-border opacity-60 bg-app-card cursor-not-allowed text-app-text-muted ";
            }
          }

          return (
            <button
              key={idx}
              disabled={showResult}
              onClick={() => onAnswerSelected(option)}
              className={btnClass}
            >
              <span className="font-medium">{option}</span>
              <AnimatePresence>
                {showResult && isActuallyCorrect && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-app-success">
                    <CheckCircle2 size={24} />
                  </motion.div>
                )}
                {showResult && isSelected && !isActuallyCorrect && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-app-error">
                    <XCircle size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </motion.div>

      {/* Explanation Banner (Review Mode or after answering) */}
      <AnimatePresence>
        {showResult && question.explanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 p-4 rounded-xl bg-app-bg-sec text-app-text-sec border border-app-border text-sm"
          >
            <strong>Note:</strong> {question.explanation}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
