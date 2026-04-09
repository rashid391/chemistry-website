import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Flame, Target, Award, TrendingUp, Users, Bell, Settings, X, ChevronRight, Zap, Crown, Gem } from 'lucide-react';
import GamificationService from '../services/gamificationService';
import { Badge, Achievement, LeaderboardEntry } from '../types/gamification';
import { getUserLevel } from '../data/gamificationData';

interface GamificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const GamificationPanel: React.FC<GamificationPanelProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'badges' | 'leaderboard' | 'achievements'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [unlockedBadges, setUnlockedBadges] = useState<Badge[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const gamificationService = GamificationService.getInstance();

  useEffect(() => {
    if (isOpen) {
      loadGamificationData();
    }
  }, [isOpen]);

  const loadGamificationData = () => {
    const statsData = gamificationService.getStatsOverview();
    setStats(statsData);
    
    const leaderboardData = gamificationService.getLeaderboard();
    setLeaderboard(leaderboardData);
    
    const badgesData = gamificationService.getUnlockedBadges();
    setUnlockedBadges(badgesData);
    
    const userStats = gamificationService.getUserStats();
    setAchievements(userStats.achievements);
    
    const notificationsData = gamificationService.getNotifications();
    setNotifications(notificationsData.slice(0, 5));
  };

  const getLevelIcon = (level: number) => {
    const levelData = getUserLevel(level);
    return levelData.icon;
  };

  const getBadgeRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-500';
      case 'rare': return 'text-blue-500';
      case 'epic': return 'text-purple-500';
      case 'legendary': return 'text-yellow-500';
      default: return 'text-gray-500';
    }
  };

  const getBadgeRarityBg = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 dark:bg-gray-800';
      case 'rare': return 'bg-blue-100 dark:bg-blue-900/20';
      case 'epic': return 'bg-purple-100 dark:bg-purple-900/20';
      case 'legendary': return 'bg-yellow-100 dark:bg-yellow-900/20';
      default: return 'bg-gray-100 dark:bg-gray-800';
    }
  };

  const getRankMedal = (rank: number) => {
    if (rank === 1) return 'medal';
    if (rank === 2) return 'medal';
    if (rank === 3) return 'medal';
    return 'hash';
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-orange-600';
    return 'text-gray-600';
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Trophy className="w-8 h-8" />
                <div>
                  <h2 className="text-2xl font-bold">Gamification</h2>
                  <p className="text-purple-100">Track your chemistry journey!</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                    {notifications.filter(n => !n.read).length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {notifications.filter(n => !n.read).length}
                      </span>
                    )}
                  </button>
                  
                  {showNotifications && (
                    <div className="absolute right-0 top-12 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 max-h-64 overflow-y-auto">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Notifications</h3>
                      {notifications.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-sm">No notifications</p>
                      ) : (
                        notifications.map((notification) => (
                          <div key={notification.id} className="mb-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center space-x-2">
                              <Zap className="w-4 h-4 text-yellow-500" />
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</p>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={onClose}
                  className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* User Stats Overview */}
          {stats && (
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{stats.currentLevel}</span>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white">{stats.levelTitle}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stats.totalXP} XP</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Flame className="w-8 h-8 text-orange-500" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white">{stats.dailyStreak} Days</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Daily Streak</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Target className="w-8 h-8 text-green-500" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white">{stats.elementsDiscovered}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Elements</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Award className="w-8 h-8 text-yellow-500" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white">{stats.unlockedBadges.length}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Badges</p>
                </div>
              </div>
              
              {/* XP Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Level Progress</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{stats.xpToNext} XP to next level</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <motion.div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.levelProgress}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'badges', label: 'Badges', icon: Award },
              { id: 'leaderboard', label: 'Leaderboard', icon: Users },
              { id: 'achievements', label: 'Achievements', icon: Trophy }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-purple-600 border-b-2 border-purple-600 dark:text-purple-400'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {/* Overview Tab */}
            {activeTab === 'overview' && stats && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-yellow-500" />
                      Recent Activity
                    </h3>
                    <div className="space-y-2">
                      {achievements.slice(-5).reverse().map((achievement) => (
                        <div key={achievement.id} className="flex items-center space-x-3 p-2 bg-white dark:bg-gray-800 rounded-lg">
                          <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                            <span className="text-purple-600 dark:text-purple-400 text-sm">+{achievement.xpReward}</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{achievement.title}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{achievement.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-green-500" />
                      Progress Stats
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Total Logins</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stats.totalLogins}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Reactions Completed</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stats.reactionsCompleted}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Quiz Average</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stats.quizScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Leaderboard Rank</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          #{stats.leaderboardPosition || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Badges Tab */}
            {activeTab === 'badges' && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {unlockedBadges.map((badge) => (
                  <motion.div
                    key={badge.id}
                    whileHover={{ scale: 1.05 }}
                    className={`${getBadgeRarityBg(badge.rarity)} rounded-lg p-4 text-center border-2 ${getBadgeRarityColor(badge.rarity)} border-opacity-20`}
                  >
                    <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br ${getBadgeRarityColor(badge.rarity)} bg-opacity-20 flex items-center justify-center`}>
                      <Trophy className={`w-6 h-6 ${getBadgeRarityColor(badge.rarity)}`} />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{badge.name}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{badge.description}</p>
                    <div className="mt-2">
                      <span className={`text-xs font-medium ${getBadgeRarityColor(badge.rarity)}`}>
                        {badge.rarity.toUpperCase()}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Leaderboard Tab */}
            {activeTab === 'leaderboard' && (
              <div className="space-y-2">
                {leaderboard.slice(0, 20).map((entry, index) => (
                  <motion.div
                    key={entry.username}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center space-x-4 p-3 rounded-lg ${
                      entry.username === 'Guest' ? 'bg-purple-100 dark:bg-purple-900/20' : 'bg-gray-50 dark:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-center w-8">
                      {entry.rank <= 3 ? (
                        <Trophy className={`w-6 h-6 ${getRankColor(entry.rank)}`} />
                      ) : (
                        <span className={`font-bold ${getRankColor(entry.rank)}`}>{entry.rank}</span>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900 dark:text-white">{entry.username}</span>
                        {entry.rank <= 3 && (
                          <Crown className={`w-4 h-4 ${getRankColor(entry.rank)}`} />
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Level {entry.level}</span>
                        <span>{entry.totalXP} XP</span>
                        <span className="flex items-center space-x-1">
                          <Flame className="w-3 h-3" />
                          <span>{entry.streak}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{entry.badges}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Achievements Tab */}
            {activeTab === 'achievements' && (
              <div className="space-y-3">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 flex items-center space-x-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                      <span className="text-white font-bold">+{achievement.xpReward}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">{achievement.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {new Date(achievement.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <Trophy className="w-6 h-6 text-yellow-500" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GamificationPanel;
