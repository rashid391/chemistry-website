import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, LogOut, Trophy, Star, BookOpen, Target, Brain, Zap, Moon, Sun, Globe, Bell, Shield, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { auth } from '../firebase';
import { authService } from '../services/authService';

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  preferences: {
    theme: 'light' | 'dark';
    language: string;
    notifications: boolean;
  };
  stats: {
    quizzesCompleted: number;
    gamesPlayed: number;
    factsLearned: number;
    achievements: number;
  };
}

interface UserProfileProps {
  user: UserProfile;
  onSignOut: () => void;
  onThemeToggle: () => void;
  currentTheme: 'light' | 'dark';
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onSignOut, onThemeToggle, currentTheme }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user.displayName);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleUpdateProfile = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Update user preferences
      await authService.updatePreferences(user.uid, {
        displayName,
        theme: currentTheme,
        language: 'en',
        notifications: true
      });
      
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (error: any) {
      setError(error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      setIsLoading(true);
      await authService.signOut();
      onSignOut();
    } catch (error: any) {
      setError(error.message || 'Failed to sign out');
      setIsLoading(false);
    }
  };

  const stats = [
    { icon: Trophy, label: 'Quizzes Completed', value: user.stats.quizzesCompleted, color: 'text-yellow-500' },
    { icon: Brain, label: 'Games Played', value: user.stats.gamesPlayed, color: 'text-blue-500' },
    { icon: BookOpen, label: 'Facts Learned', value: user.stats.factsLearned, color: 'text-green-500' },
    { icon: Star, label: 'Achievements', value: user.stats.achievements, color: 'text-purple-500' }
  ];

  const achievements = [
    { icon: Target, name: 'First Quiz', description: 'Complete your first chemistry quiz', unlocked: true },
    { icon: Zap, name: 'Speed Demon', description: 'Complete a quiz in under 30 seconds', unlocked: user.stats.quizzesCompleted > 0 },
    { icon: Brain, name: 'Chemistry Master', description: 'Score 100% on 10 quizzes', unlocked: user.stats.quizzesCompleted >= 10 },
    { icon: Star, name: 'Fact Finder', description: 'Learn 50 chemistry facts', unlocked: user.stats.factsLearned >= 50 }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">User Profile</h2>
          <button
            onClick={handleSignOut}
            disabled={isLoading}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <Settings className="w-4 h-4 animate-spin" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
            Sign Out
          </button>
        </div>

        {/* User Info */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center space-x-4">
            <img
              src={user.photoURL}
              alt={user.displayName}
              className="w-20 h-20 rounded-full border-4 border-white/20"
            />
            <div className="flex-1">
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="px-3 py-1 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="Enter your name"
                  />
                  <button
                    onClick={handleUpdateProfile}
                    disabled={isLoading}
                    className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    {isLoading ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setDisplayName(user.displayName);
                    }}
                    className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div>
                  <h3 className="text-xl font-bold">{user.displayName}</h3>
                  <p className="text-white/80">{user.email}</p>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="mt-2 text-sm text-white/70 hover:text-white/90 transition-colors"
                  >
                    Edit Profile
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Settings</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                {currentTheme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                <span className="text-gray-900 dark:text-white">Theme</span>
              </div>
              <button
                onClick={onThemeToggle}
                className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                {currentTheme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5" />
                <span className="text-gray-900 dark:text-white">Language</span>
              </div>
              <select
                value={user.preferences.language}
                className="px-3 py-1 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-lg text-gray-900 dark:text-white"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="es">Spanish</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <span className="text-gray-900 dark:text-white">Notifications</span>
              </div>
              <button
                className={`px-3 py-1 rounded-lg transition-colors ${
                  user.preferences.notifications
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
                }`}
              >
                {user.preferences.notifications ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Achievements</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-lg border-2 ${
                  achievement.unlocked
                    ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20'
                    : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    achievement.unlocked
                      ? 'bg-yellow-400 text-white'
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-400'
                  }`}>
                    <achievement.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${
                      achievement.unlocked
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {achievement.name}
                    </h4>
                    <p className={`text-sm ${
                      achievement.unlocked
                        ? 'text-gray-700 dark:text-gray-300'
                        : 'text-gray-400 dark:text-gray-500'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.unlocked && (
                    <CheckCircle className="w-5 h-5 text-yellow-500" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-gray-900 dark:text-white">View Leaderboard</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span className="text-gray-900 dark:text-white">Privacy Settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center gap-2 text-green-800 dark:text-green-200"
            >
              <CheckCircle className="w-4 h-4" />
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center gap-2 text-red-800 dark:text-red-200"
            >
              <AlertCircle className="w-4 h-4" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default UserProfile;
