import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RotateCcw, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { Element, QuizQuestion } from '../types/element';

interface QuizProps {
  elements: Element[];
}

const Quiz: React.FC<QuizProps> = ({ elements }) => {
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [isQuizActive, setIsQuizActive] = useState(false);

  const generateQuestion = (): QuizQuestion => {
    const questionTypes = [
      'symbol',
      'name',
      'atomic-number',
      'category',
      'uses'
    ];
    
    const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];
    const correctElement = elements[Math.floor(Math.random() * elements.length)];
    
    let question = '';
    let options: string[] = [];
    let correctAnswer = 0;
    
    switch (questionType) {
      case 'symbol':
        question = `What is the chemical symbol for ${correctElement.name}?`;
        options = [correctElement.symbol];
        while (options.length < 4) {
          const randomElement = elements[Math.floor(Math.random() * elements.length)];
          if (!options.includes(randomElement.symbol) && randomElement.symbol !== correctElement.symbol) {
            options.push(randomElement.symbol);
          }
        }
        break;
        
      case 'name':
        question = `Which element has the symbol ${correctElement.symbol}?`;
        options = [correctElement.name];
        while (options.length < 4) {
          const randomElement = elements[Math.floor(Math.random() * elements.length)];
          if (!options.includes(randomElement.name) && randomElement.name !== correctElement.name) {
            options.push(randomElement.name);
          }
        }
        break;
        
      case 'atomic-number':
        question = `What is the atomic number of ${correctElement.name}?`;
        options = [correctElement.number.toString()];
        while (options.length < 4) {
          const randomNum = Math.floor(Math.random() * 118) + 1;
          if (!options.includes(randomNum.toString()) && randomNum !== correctElement.number) {
            options.push(randomNum.toString());
          }
        }
        break;
        
      case 'category':
        question = `What category does ${correctElement.name} belong to?`;
        const categories = ['alkali-metal', 'alkaline-earth', 'transition-metal', 'post-transition', 'metalloid', 'nonmetal', 'halogen', 'noble-gas', 'lanthanide', 'actinide'];
        options = [correctElement.category];
        while (options.length < 4) {
          const randomCategory = categories[Math.floor(Math.random() * categories.length)];
          if (!options.includes(randomCategory) && randomCategory !== correctElement.category) {
            options.push(randomCategory);
          }
        }
        break;
        
      case 'uses':
        question = `Which element is commonly used for: ${correctElement.uses.split(',')[0]}?`;
        options = [correctElement.name];
        while (options.length < 4) {
          const randomElement = elements[Math.floor(Math.random() * elements.length)];
          if (!options.includes(randomElement.name) && randomElement.name !== correctElement.name) {
            options.push(randomElement.name);
          }
        }
        break;
        
      default:
        question = `What is the chemical symbol for ${correctElement.name}?`;
        options = [correctElement.symbol];
        while (options.length < 4) {
          const randomElement = elements[Math.floor(Math.random() * elements.length)];
          if (!options.includes(randomElement.symbol) && randomElement.symbol !== correctElement.symbol) {
            options.push(randomElement.symbol);
          }
        }
    }
    
    // Shuffle options
    const shuffledOptions = [...options].sort(() => Math.random() - 0.5);
    correctAnswer = shuffledOptions.indexOf(options[0]);
    
    return {
      question,
      options: shuffledOptions,
      correctAnswer,
      element: correctElement
    };
  };

  const startQuiz = () => {
    setIsQuizActive(true);
    setScore(0);
    setTotalQuestions(0);
    nextQuestion();
  };

  const nextQuestion = () => {
    const newQuestion = generateQuestion();
    setCurrentQuestion(newQuestion);
    setSelectedAnswer(null);
    setShowResult(false);
    setTotalQuestions(prev => prev + 1);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    const isCorrect = answerIndex === currentQuestion!.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const resetQuiz = () => {
    setIsQuizActive(false);
    setCurrentQuestion(null);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setTotalQuestions(0);
  };

  const getScoreColor = () => {
    const percentage = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
    if (percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreMessage = () => {
    const percentage = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
    if (percentage >= 90) return 'Outstanding! You\'re a chemistry expert!';
    if (percentage >= 80) return 'Excellent! Great knowledge!';
    if (percentage >= 70) return 'Good job! Keep learning!';
    if (percentage >= 60) return 'Not bad! Room for improvement!';
    return 'Keep practicing! You\'ll get better!';
  };

  return (
    <div className="space-y-6">
      {/* Quiz Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-300">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Chemistry Quiz</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Test your knowledge of the periodic table!</p>
          </div>
          <div className="flex items-center space-x-4">
            {isQuizActive && (
              <div className="text-center">
                <div className={`text-2xl font-bold ${getScoreColor()}`}>
                  {score}/{totalQuestions}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Score</div>
              </div>
            )}
            <button
              onClick={isQuizActive ? resetQuiz : startQuiz}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              {isQuizActive ? <RotateCcw className="w-4 h-4" /> : <Trophy className="w-4 h-4" />}
              <span>{isQuizActive ? 'Reset Quiz' : 'Start Quiz'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiz Content */}
      {isQuizActive ? (
        <AnimatePresence mode="wait">
          {currentQuestion && (
            <motion.div
              key={totalQuestions}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-300"
            >
              {/* Question */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Question {totalQuestions}
                </h3>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  {currentQuestion.question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === currentQuestion.correctAnswer;
                  const showCorrect = showResult && isCorrect;
                  const showIncorrect = showResult && isSelected && !isCorrect;

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showResult}
                      className={`
                        w-full text-left p-4 rounded-lg border-2 transition-all duration-200
                        ${showCorrect 
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                          : showIncorrect
                          ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                          : isSelected
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                        }
                        ${!showResult && 'hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer'}
                        ${showResult && 'cursor-not-allowed'}
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-900 dark:text-white font-medium">
                          {option}
                        </span>
                        <div className="flex items-center space-x-2">
                          {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                          {showIncorrect && <XCircle className="w-5 h-5 text-red-500" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Result Feedback */}
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {selectedAnswer === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        The correct answer is: {currentQuestion.options[currentQuestion.correctAnswer]}
                      </p>
                      {currentQuestion.element && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {currentQuestion.element.name} ({currentQuestion.element.symbol}) - {currentQuestion.element.description}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={nextQuestion}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center transition-colors duration-300">
          <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Ready to test your chemistry knowledge?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Answer questions about elements, their symbols, properties, and uses!
          </p>
          <button
            onClick={startQuiz}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Trophy className="w-5 h-5" />
            <span>Start Quiz</span>
          </button>
        </div>
      )}

      {/* Quiz Results Summary */}
      {totalQuestions > 0 && !isQuizActive && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-300"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quiz Results</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Final Score:</span>
              <span className={`text-2xl font-bold ${getScoreColor()}`}>
                {score}/{totalQuestions}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Percentage:</span>
              <span className={`text-lg font-semibold ${getScoreColor()}`}>
                {totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0}%
              </span>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className={`text-center ${getScoreColor()} font-medium`}>
                {getScoreMessage()}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Quiz;
