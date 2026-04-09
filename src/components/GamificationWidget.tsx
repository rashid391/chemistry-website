import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Flame, Star, Zap, Bell, ChevronUp, TrendingUp, Award } from 'lucide-react';
import GamificationService from '../services/gamificationService';

interface GamificationWidgetProps {
  onClick: () => void;
}

const GamificationWidget: React.FC<GamificationWidgetProps> = ({ onClick }) => {
  const [stats, setStats] = useState<any>(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [showStreakBonus, setShowStreakBonus] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const gamificationService = GamificationService.getInstance();

  useEffect(() => {
    // Check for daily streak and load stats
    const { streak, isNewDay, streakBonus } = gamificationService.checkDailyStreak();
    
    if (isNewDay) {
      if (streakBonus > 0) {
        setShowStreakBonus(true);
        setTimeout(() => setShowStreakBonus(false), 3000);
      }
    }

    loadStats();
    checkNotifications();
  }, []);

  const loadStats = () => {
    const statsData = gamificationService.getStatsOverview();
    setStats(statsData);
  };

  const checkNotifications = () => {
    const notifications = gamificationService.getNotifications();
    setUnreadNotifications(notifications.filter(n => !n.read).length);
  };

  if (!stats) return null;

  return (
    <>
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg font-medium transition-all shadow-lg"
      >
        <Trophy className="w-4 h-4" />
        <span className="hidden sm:inline">Level {stats.currentLevel}</span>
        
        {/* XP Progress Indicator */}
        <div className="hidden md:block w-16 h-2 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-400"
            initial={{ width: 0 }}
            animate={{ width: `${stats.levelProgress}%` }}
            transition={{ duration: 1 }}
          />
        </div>

        {/* Streak Indicator */}
        {stats.dailyStreak > 0 && (
          <div className="flex items-center space-x-1 px-2 py-1 bg-orange-500 rounded-full">
            <Flame className="w-3 h-3" />
            <span className="text-xs font-bold">{stats.dailyStreak}</span>
          </div>
        )}

        {/* Notification Badge */}
        {unreadNotifications > 0 && (
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
            {unreadNotifications}
          </div>
        )}
      </motion.button>

      {/* Level Up Animation */}
      <AnimatePresence>
        {showLevelUp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed top-20 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-4 rounded-lg shadow-2xl z-50"
          >
            <div className="flex items-center space-x-3">
              <Star className="w-8 h-8" />
              <div>
                <p className="font-bold text-lg">Level Up!</p>
                <p className="text-sm">You're now Level {stats.currentLevel}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Streak Bonus Animation */}
      <AnimatePresence>
        {showStreakBonus && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed top-20 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4 rounded-lg shadow-2xl z-50"
          >
            <div className="flex items-center space-x-3">
              <Flame className="w-8 h-8" />
              <div>
                <p className="font-bold text-lg">Streak Bonus!</p>
                <p className="text-sm">+50 XP for {stats.dailyStreak} day streak!</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement Notification */}
      <AnimatePresence>
        {unreadNotifications > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-4 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-4 z-40 max-w-sm"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 dark:text-white">New Achievement!</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">You have {unreadNotifications} new notifications</p>
              </div>
              <button
                onClick={() => onClick()}
                className="px-3 py-1 bg-purple-500 text-white text-sm rounded-lg hover:bg-purple-600"
              >
                View
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GamificationWidget;
