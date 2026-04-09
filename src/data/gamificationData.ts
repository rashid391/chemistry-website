import { UserLevel, Badge } from '../types/gamification';

// Level progression system
export const userLevels: UserLevel[] = [
  { level: 1, title: 'Chemistry Novice', minXP: 0, maxXP: 100, color: '#94a3b8', icon: 'flask' },
  { level: 2, title: 'Element Explorer', minXP: 100, maxXP: 250, color: '#60a5fa', icon: 'search' },
  { level: 3, title: 'Reaction Apprentice', minXP: 250, maxXP: 500, color: '#10b981', icon: 'atom' },
  { level: 4, title: 'Molecule Master', minXP: 500, maxXP: 1000, color: '#f59e0b', icon: 'hexagon' },
  { level: 5, title: 'Chemistry Expert', minXP: 1000, maxXP: 2000, color: '#8b5cf6', icon: 'star' },
  { level: 6, title: 'Lab Wizard', minXP: 2000, maxXP: 3500, color: '#ec4899', icon: 'sparkles' },
  { level: 7, title: 'Elemental Sage', minXP: 3500, maxXP: 5000, color: '#ef4444', icon: 'fire' },
  { level: 8, title: 'Reaction Master', minXP: 5000, maxXP: 7500, color: '#f97316', icon: 'zap' },
  { level: 9, title: 'Chemistry Virtuoso', minXP: 7500, maxXP: 10000, color: '#a855f7', icon: 'crown' },
  { level: 10, title: 'Periodic Legend', minXP: 10000, maxXP: 15000, color: '#dc2626', icon: 'trophy' },
  { level: 11, title: 'Molecular God', minXP: 15000, maxXP: 25000, color: '#ea580c', icon: 'gem' },
  { level: 12, title: 'Chemistry Immortal', minXP: 25000, maxXP: Infinity, color: '#fbbf24', icon: 'infinity' }
];

// Badge system
export const allBadges: Badge[] = [
  // Streak Badges
  {
    id: 'first_day',
    name: 'First Day',
    description: 'Login for the first time',
    icon: 'sunrise',
    color: '#fbbf24',
    requirement: { type: 'login', value: 1 },
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'week_warrior',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: 'calendar',
    color: '#60a5fa',
    requirement: { type: 'streak', value: 7 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'month_master',
    name: 'Month Master',
    description: 'Maintain a 30-day streak',
    icon: 'calendar-check',
    color: '#10b981',
    requirement: { type: 'streak', value: 30 },
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 'year_legend',
    name: 'Year Legend',
    description: 'Maintain a 365-day streak',
    icon: 'award',
    color: '#ef4444',
    requirement: { type: 'streak', value: 365 },
    unlocked: false,
    rarity: 'legendary'
  },

  // XP Badges
  {
    id: 'xp_rookie',
    name: 'XP Rookie',
    description: 'Earn 100 XP',
    icon: 'star-half',
    color: '#94a3b8',
    requirement: { type: 'xp', value: 100 },
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'xp_master',
    name: 'XP Master',
    description: 'Earn 1000 XP',
    icon: 'star',
    color: '#f59e0b',
    requirement: { type: 'xp', value: 1000 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'xp_legend',
    name: 'XP Legend',
    description: 'Earn 10000 XP',
    icon: 'sparkles',
    color: '#8b5cf6',
    requirement: { type: 'xp', value: 10000 },
    unlocked: false,
    rarity: 'epic'
  },

  // Element Discovery Badges
  {
    id: 'element_collector',
    name: 'Element Collector',
    description: 'Discover 10 different elements',
    icon: 'grid-3x3',
    color: '#06b6d4',
    requirement: { type: 'elements', value: 10 },
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'periodic_explorer',
    name: 'Periodic Explorer',
    description: 'Discover 50 different elements',
    icon: 'globe',
    color: '#0ea5e9',
    requirement: { type: 'elements', value: 50 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'element_master',
    name: 'Element Master',
    description: 'Discover all 118 elements',
    icon: 'infinity',
    color: '#7c3aed',
    requirement: { type: 'elements', value: 118 },
    unlocked: false,
    rarity: 'legendary'
  },

  // Reaction Badges
  {
    id: 'reaction_rookie',
    name: 'Reaction Rookie',
    description: 'Complete 5 reactions',
    icon: 'flask-conical',
    color: '#84cc16',
    requirement: { type: 'reactions', value: 5 },
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'reaction_expert',
    name: 'Reaction Expert',
    description: 'Complete 50 reactions',
    icon: 'beaker',
    color: '#22c55e',
    requirement: { type: 'reactions', value: 50 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'reaction_master',
    name: 'Reaction Master',
    description: 'Complete 200 reactions',
    icon: 'atom',
    color: '#16a34a',
    requirement: { type: 'reactions', value: 200 },
    unlocked: false,
    rarity: 'epic'
  },

  // Quiz Badges
  {
    id: 'quiz_rookie',
    name: 'Quiz Rookie',
    description: 'Complete your first quiz',
    icon: 'brain-circuit',
    color: '#f97316',
    requirement: { type: 'quiz', value: 1 },
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'quiz_expert',
    name: 'Quiz Expert',
    description: 'Score 80% or higher on 10 quizzes',
    icon: 'graduation-cap',
    color: '#ea580c',
    requirement: { type: 'quiz', value: 10 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'quiz_master',
    name: 'Quiz Master',
    description: 'Score 90% or higher on 50 quizzes',
    icon: 'trophy',
    color: '#dc2626',
    requirement: { type: 'quiz', value: 50 },
    unlocked: false,
    rarity: 'epic'
  },

  // Favorites Badges
  {
    id: 'favorite_collector',
    name: 'Favorite Collector',
    description: 'Add 10 elements to favorites',
    icon: 'heart',
    color: '#ec4899',
    requirement: { type: 'favorites', value: 10 },
    unlocked: false,
    rarity: 'common'
  },
  {
    id: 'favorite_enthusiast',
    name: 'Favorite Enthusiast',
    description: 'Add 50 elements to favorites',
    icon: 'heart-handshake',
    color: '#db2777',
    requirement: { type: 'favorites', value: 50 },
    unlocked: false,
    rarity: 'rare'
  },

  // Special Badges
  {
    id: 'early_bird',
    name: 'Early Bird',
    description: 'Login before 8 AM for 7 days straight',
    icon: 'sun',
    color: '#fbbf24',
    requirement: { type: 'special', value: 1 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'night_owl',
    name: 'Night Owl',
    description: 'Login after 10 PM for 7 days straight',
    icon: 'moon',
    color: '#6366f1',
    requirement: { type: 'special', value: 1 },
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Complete 10 reactions in under 5 minutes',
    icon: 'zap',
    color: '#ef4444',
    requirement: { type: 'special', value: 1 },
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Score 100% on 5 consecutive quizzes',
    icon: 'target',
    color: '#10b981',
    requirement: { type: 'special', value: 1 },
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 'chemistry_god',
    name: 'Chemistry God',
    description: 'Unlock all other badges',
    icon: 'crown',
    color: '#fbbf24',
    requirement: { type: 'special', value: 1 },
    unlocked: false,
    rarity: 'legendary'
  }
];

// XP rewards for different activities
export const xpRewards = {
  login: 10,
  dailyStreak: 50,
  elementDiscover: 5,
  reactionComplete: 15,
  quizComplete: 20,
  quizPerfect: 50,
  favoriteAdd: 3,
  badgeUnlock: 100,
  levelUp: 200,
  milestone: 500
};

// Helper functions
export const getUserLevel = (xp: number): UserLevel => {
  for (let i = userLevels.length - 1; i >= 0; i--) {
    if (xp >= userLevels[i].minXP) {
      return userLevels[i];
    }
  }
  return userLevels[0];
};

export const getXPToNextLevel = (currentXP: number): number => {
  const currentLevel = getUserLevel(currentXP);
  if (currentLevel.level === userLevels[userLevels.length - 1].level) {
    return 0;
  }
  return currentLevel.maxXP - currentXP;
};

export const getLevelProgress = (currentXP: number): number => {
  const currentLevel = getUserLevel(currentXP);
  if (currentLevel.level === userLevels[userLevels.length - 1].level) {
    return 100;
  }
  const levelRange = currentLevel.maxXP - currentLevel.minXP;
  const progress = currentXP - currentLevel.minXP;
  return (progress / levelRange) * 100;
};
