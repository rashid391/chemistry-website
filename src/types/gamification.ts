export interface UserLevel {
  level: number;
  title: string;
  minXP: number;
  maxXP: number;
  color: string;
  icon: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: {
    type: 'streak' | 'xp' | 'elements' | 'reactions' | 'quiz' | 'favorites' | 'login' | 'special';
    value: number;
  };
  unlocked: boolean;
  unlockedAt?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserStats {
  totalXP: number;
  currentLevel: number;
  levelXP: number;
  nextLevelXP: number;
  dailyStreak: number;
  longestStreak: number;
  lastLoginDate: string;
  totalLogins: number;
  elementsDiscovered: number;
  reactionsCompleted: number;
  quizScore: number;
  totalQuizAttempts: number;
  favoritesCount: number;
  badgesUnlocked: string[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  type: 'streak' | 'level' | 'level_up' | 'badge' | 'milestone';
  title: string;
  description: string;
  xpReward: number;
  timestamp: string;
  icon: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  level: number;
  totalXP: number;
  streak: number;
  badges: number;
  avatar?: string;
  lastActive: string;
}

export interface GamificationNotification {
  id: string;
  type: 'achievement' | 'level_up' | 'badge' | 'streak';
  title: string;
  message: string;
  xpReward?: number;
  icon: string;
  timestamp: string;
  read: boolean;
}

export interface ActivityEvent {
  type: 'login' | 'element_discover' | 'reaction_complete' | 'quiz_complete' | 'favorite_add' | 'streak_maintain';
  timestamp: string;
  xp: number;
  details?: any;
}
