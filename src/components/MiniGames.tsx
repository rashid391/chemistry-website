import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  Gamepad2, 
  Trophy, 
  Clock, 
  Target, 
  Zap, 
  Brain, 
  Shuffle, 
  Play, 
  RotateCcw, 
  Star, 
  Award,
  Timer,
  CheckCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Flame
} from 'lucide-react';
import elementsData from '../data/elements.json';

interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  category: string;
  electronConfiguration: string;
  boilingPoint: number;
  meltingPoint: number;
  uses: string;
  description: string;
  period: number;
  group: number;
}

interface GameScore {
  gameType: string;
  score: number;
  time: number;
  accuracy: number;
  timestamp: Date;
}

interface MiniGamesProps {
  className?: string;
}

const MiniGames: React.FC<MiniGamesProps> = ({ className = "" }) => {
  const [currentGame, setCurrentGame] = useState<'menu' | 'dragdrop' | 'matching' | 'timechallenge' | 'properties'>('menu');
  const [gameState, setGameState] = useState<'playing' | 'paused' | 'finished'>('playing');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [highScores, setHighScores] = useState<GameScore[]>([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect' | 'perfect'; message: string } | null>(null);

  // Game-specific states
  const [dragDropElements, setDragDropElements] = useState<Element[]>([]);
  const [droppedElements, setDroppedElements] = useState<{ element: Element; position: number }[]>([]);
  const [matchingPairs, setMatchingPairs] = useState<{ element: Element; matched: boolean }[]>([]);
  const [selectedCard, setSelectedCard] = useState<Element | null>(null);
  const [timeChallengeElements, setTimeChallengeElements] = useState<Element[]>([]);
  const [userAnswers, setUserAnswers] = useState<{ element: Element; answer: string }[]>([]);
  const [propertiesGame, setPropertiesGame] = useState<{ element: Element; property: string; options: string[] }[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<{ element: Element; property: string } | null>(null);

  // Timer effect
  useEffect(() => {
    if (currentGame !== 'menu' && gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameState === 'playing') {
      endGame();
    }
  }, [timeLeft, gameState, currentGame]);

  // Initialize games
  const initializeDragDrop = useCallback(() => {
    const elements = elementsData.slice(0, 20).sort(() => Math.random() - 0.5);
    setDragDropElements(elements);
    setDroppedElements([]);
    setScore(0);
    setTimeLeft(120);
    setGameState('playing');
  }, []);

  const initializeMatching = useCallback(() => {
    const elements = elementsData.slice(0, 10);
    const pairs = elements.map(element => ({ element, matched: false }));
    setMatchingPairs([...pairs, ...pairs].sort(() => Math.random() - 0.5));
    setSelectedCard(null);
    setScore(0);
    setTimeLeft(90);
    setGameState('playing');
  }, []);

  const initializeTimeChallenge = useCallback(() => {
    const elements = elementsData.slice(0, 15).sort(() => Math.random() - 0.5);
    setTimeChallengeElements(elements);
    setUserAnswers([]);
    setScore(0);
    setTimeLeft(60);
    setGameState('playing');
  }, []);

  const initializeProperties = useCallback(() => {
    const elements = elementsData.slice(0, 12);
    const gameData = elements.map(element => {
      const properties = ['symbol', 'name', 'atomic number', 'period', 'group'];
      const selectedProperty = properties[Math.floor(Math.random() * properties.length)];
      const correctAnswer = selectedProperty === 'symbol' ? element.symbol :
                           selectedProperty === 'name' ? element.name :
                           selectedProperty === 'atomic number' ? element.number.toString() :
                           selectedProperty === 'period' ? element.period.toString() :
                           element.group.toString();
      
      const wrongAnswers = elements
        .filter(e => e.number !== element.number)
        .map(e => {
          if (selectedProperty === 'symbol') return e.symbol;
          if (selectedProperty === 'name') return e.name;
          if (selectedProperty === 'atomic number') return e.number.toString();
          if (selectedProperty === 'period') return e.period.toString();
          return e.group.toString();
        })
        .filter((answer, index, self) => self.indexOf(answer) === index)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      
      const options = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
      
      return {
        element,
        property: selectedProperty,
        options
      };
    });
    setPropertiesGame(gameData.sort(() => Math.random() - 0.5));
    setScore(0);
    setTimeLeft(100);
    setGameState('playing');
  }, []);

  // Game handlers
  const handleDragDrop = (element: Element, position: number) => {
    const correctPosition = element.number - 1;
    if (position === correctPosition) {
      setScore(score + 10);
      setStreak(streak + 1);
      setFeedback({ type: 'correct', message: `Perfect! ${element.name} is in position ${position + 1}` });
    } else {
      setStreak(0);
      setFeedback({ type: 'incorrect', message: `Oops! ${element.name} belongs at position ${correctPosition + 1}` });
    }
    
    setDroppedElements([...droppedElements, { element, position }]);
    
    setTimeout(() => setFeedback(null), 2000);
  };

  const handleMatching = (element: Element) => {
    if (!selectedCard) {
      setSelectedCard(element);
    } else if (selectedCard.number === element.number) {
      setMatchingPairs(matchingPairs.map(pair => 
        pair.element.number === element.number ? { ...pair, matched: true } : pair
      ));
      setScore(score + 15);
      setStreak(streak + 1);
      setFeedback({ type: 'perfect', message: `Perfect match! ${element.name}` });
      setSelectedCard(null);
    } else {
      setStreak(0);
      setFeedback({ type: 'incorrect', message: 'Not a match!' });
      setSelectedCard(null);
    }
    
    setTimeout(() => setFeedback(null), 1500);
  };

  const handleTimeChallenge = (element: Element, answer: string) => {
    const isCorrect = answer === element.name || answer === element.symbol;
    
    if (isCorrect) {
      setScore(score + 20);
      setStreak(streak + 1);
      setFeedback({ type: 'correct', message: `Correct! ${element.name} (${element.symbol})` });
    } else {
      setStreak(0);
      setFeedback({ type: 'incorrect', message: `Wrong! It was ${element.name}` });
    }
    
    setUserAnswers([...userAnswers, { element, answer }]);
    setTimeChallengeElements(timeChallengeElements.filter(e => e.number !== element.number));
    
    setTimeout(() => setFeedback(null), 1500);
  };

  const handleProperties = (element: Element, selectedOption: string) => {
    const gameItem = propertiesGame.find(g => g.element.number === element.number);
    if (!gameItem) return;
    
    const correctAnswer = gameItem.property === 'symbol' ? element.symbol :
                         gameItem.property === 'name' ? element.name :
                         gameItem.property === 'atomic number' ? element.number.toString() :
                         gameItem.property === 'period' ? element.period.toString() :
                         element.group.toString();
    
    if (selectedOption === correctAnswer) {
      setScore(score + 25);
      setStreak(streak + 1);
      setFeedback({ type: 'correct', message: `Correct! ${gameItem.property}: ${correctAnswer}` });
    } else {
      setStreak(0);
      setFeedback({ type: 'incorrect', message: `Wrong! ${gameItem.property} was ${correctAnswer}` });
    }
    
    setPropertiesGame(propertiesGame.filter(g => g.element.number !== element.number));
    
    setTimeout(() => setFeedback(null), 1500);
  };

  const endGame = () => {
    setGameState('finished');
    const accuracy = currentGame === 'dragdrop' ? (droppedElements.length / dragDropElements.length) * 100 :
                    currentGame === 'matching' ? (matchingPairs.filter(p => p.matched).length / matchingPairs.length) * 100 :
                    currentGame === 'timechallenge' ? (userAnswers.filter(a => a.answer === a.element.name || a.answer === a.element.symbol).length / userAnswers.length) * 100 :
                    (propertiesGame.length - propertiesGame.length) / propertiesGame.length * 100;
    
    const newScore: GameScore = {
      gameType: currentGame,
      score,
      time: 60 - timeLeft,
      accuracy,
      timestamp: new Date()
    };
    
    setHighScores([...highScores, newScore].sort((a, b) => b.score - a.score).slice(0, 10));
  };

  const resetGame = () => {
    setScore(0);
    setTimeLeft(60);
    setStreak(0);
    setGameState('playing');
    setFeedback(null);
    
    if (currentGame === 'dragdrop') initializeDragDrop();
    else if (currentGame === 'matching') initializeMatching();
    else if (currentGame === 'timechallenge') initializeTimeChallenge();
    else if (currentGame === 'properties') initializeProperties();
  };

  // Game components
  const DragDropGame = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Drag & Drop Elements</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">Drag elements to their correct positions in the periodic table!</p>
        
        {/* Periodic Table Grid */}
        <div className="grid grid-cols-10 gap-2 mb-6">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="h-16 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-sm text-gray-500 dark:text-gray-400"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const elementData = e.dataTransfer.getData('element');
                if (elementData) {
                  const element = JSON.parse(elementData);
                  handleDragDrop(element, i);
                }
              }}
            >
              {droppedElements.find(d => d.position === i)?.element.symbol || i + 1}
            </div>
          ))}
        </div>
        
        {/* Draggable Elements */}
        <div className="grid grid-cols-5 gap-3">
          {dragDropElements.filter(element => !droppedElements.find(d => d.element.number === element.number)).map(element => (
            <div
              key={element.number}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('element', JSON.stringify(element))}
              className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg cursor-move hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              <div className="text-center">
                <div className="font-bold text-blue-800 dark:text-blue-200">{element.symbol}</div>
                <div className="text-xs text-blue-600 dark:text-blue-400">{element.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MatchingGame = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Element Matching</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">Match the element cards!</p>
        
        <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
          {matchingPairs.map((pair, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => !pair.matched && handleMatching(pair.element)}
              className={`h-24 rounded-lg cursor-pointer transition-all ${
                pair.matched ? 'bg-green-100 dark:bg-green-900' :
                selectedCard?.number === pair.element.number ? 'bg-blue-100 dark:bg-blue-900' :
                'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <div className="h-full flex items-center justify-center p-2">
                {pair.matched ? (
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                ) : (
                  <div className="text-center">
                    <div className="font-bold text-gray-900 dark:text-white">{pair.element.symbol}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">{pair.element.name}</div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const TimeChallengeGame = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Time Challenge</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">Quick! Name the elements as fast as you can!</p>
        
        <div className="space-y-4">
          {timeChallengeElements.map(element => (
            <div key={element.number} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                {element.symbol}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter element name or symbol..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleTimeChallenge(element, e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PropertiesGame = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Element Properties</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">Match the element with its correct property!</p>
        
        <div className="space-y-6">
          {propertiesGame.map((gameItem, index) => (
            <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {gameItem.element.symbol}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{gameItem.element.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">What is the {gameItem.property}?</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {gameItem.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    onClick={() => handleProperties(gameItem.element, option)}
                    className="px-4 py-2 bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-lg text-blue-800 dark:text-blue-200 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const GameMenu = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setCurrentGame('dragdrop');
            initializeDragDrop();
          }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl cursor-pointer text-white"
        >
          <Target className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold mb-2">Drag & Drop</h3>
          <p className="text-blue-100">Place elements in correct positions</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setCurrentGame('matching');
            initializeMatching();
          }}
          className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl cursor-pointer text-white"
        >
          <Brain className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold mb-2">Matching</h3>
          <p className="text-green-100">Match element pairs</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setCurrentGame('timechallenge');
            initializeTimeChallenge();
          }}
          className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-xl cursor-pointer text-white"
        >
          <Timer className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold mb-2">Time Challenge</h3>
          <p className="text-red-100">Race against time</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setCurrentGame('properties');
            initializeProperties();
          }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl cursor-pointer text-white"
        >
          <Zap className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold mb-2">Properties</h3>
          <p className="text-purple-100">Test element knowledge</p>
        </motion.div>
      </div>

      {/* High Scores */}
      {highScores.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
            High Scores
          </h3>
          <div className="space-y-2">
            {highScores.slice(0, 5).map((score, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{score.gameType}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Score: {score.score} | Time: {score.time}s | Accuracy: {score.accuracy.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Gamepad2 className="w-8 h-8 text-purple-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mini Games</h2>
        </div>
        {currentGame !== 'menu' && (
          <button
            onClick={() => setCurrentGame('menu')}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Back to Menu
          </button>
        )}
      </div>

      {/* Game Stats */}
      {currentGame !== 'menu' && (
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{score}</div>
            <div className="text-sm text-blue-800 dark:text-blue-200">Score</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{timeLeft}s</div>
            <div className="text-sm text-green-800 dark:text-green-200">Time Left</div>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{streak}</div>
            <div className="text-sm text-yellow-800 dark:text-yellow-200">Streak</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{currentLevel}</div>
            <div className="text-sm text-purple-800 dark:text-purple-200">Level</div>
          </div>
        </div>
      )}

      {/* Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`mb-6 p-4 rounded-lg text-center font-medium ${
              feedback.type === 'correct' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
              feedback.type === 'perfect' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200' :
              'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'
            }`}
          >
            {feedback.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentGame}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentGame === 'menu' && <GameMenu />}
          {currentGame === 'dragdrop' && <DragDropGame />}
          {currentGame === 'matching' && <MatchingGame />}
          {currentGame === 'timechallenge' && <TimeChallengeGame />}
          {currentGame === 'properties' && <PropertiesGame />}
        </motion.div>
      </AnimatePresence>

      {/* Game Controls */}
      {currentGame !== 'menu' && (gameState === 'playing' || gameState === 'paused') && (
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => setGameState(gameState === 'paused' ? 'playing' : 'paused')}
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            {gameState === 'paused' ? <Play className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
            {gameState === 'paused' ? 'Resume' : 'Pause'}
          </button>
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Restart
          </button>
        </div>
      )}

      {/* Game Finished */}
      {gameState === 'finished' && (
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-8 rounded-xl text-white text-center">
          <Trophy className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Game Over!</h3>
          <p className="text-xl mb-4">Final Score: {score}</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Play Again
            </button>
            <button
              onClick={() => setCurrentGame('menu')}
              className="px-6 py-3 bg-white/20 text-white rounded-lg font-medium hover:bg-white/30 transition-colors"
            >
              Back to Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiniGames;
