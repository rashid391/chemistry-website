import { UserStats, Achievement, Badge, LeaderboardEntry, GamificationNotification, ActivityEvent } from '../types/gamification';
import { allBadges, getUserLevel, getXPToNextLevel, xpRewards } from '../data/gamificationData';

class GamificationService {
  private static instance: GamificationService;
  private username: string = 'Guest';

  static getInstance(): GamificationService {
    if (!GamificationService.instance) {
      GamificationService.instance = new GamificationService();
    }
    return GamificationService.instance;
  }

  setUsername(username: string) {
    this.username = username;
  }

  // User Stats Management
  getUserStats(): UserStats {
    const statsKey = `gamification_${this.username}`;
    const stored = localStorage.getItem(statsKey);
    
    if (stored) {
      return JSON.parse(stored);
    }

    // Default stats for new user
    const defaultStats: UserStats = {
      totalXP: 0,
      currentLevel: 1,
      levelXP: 0,
      nextLevelXP: 100,
      dailyStreak: 0,
      longestStreak: 0,
      lastLoginDate: '',
      totalLogins: 0,
      elementsDiscovered: 0,
      reactionsCompleted: 0,
      quizScore: 0,
      totalQuizAttempts: 0,
      favoritesCount: 0,
      badgesUnlocked: [],
      achievements: []
    };

    this.saveUserStats(defaultStats);
    return defaultStats;
  }

  saveUserStats(stats: UserStats) {
    const statsKey = `gamification_${this.username}`;
    localStorage.setItem(statsKey, JSON.stringify(stats));
  }

  // XP and Level Management
  addXP(amount: number, reason: string): Achievement | null {
    const stats = this.getUserStats();
    const oldLevel = getUserLevel(stats.totalXP);
    
    stats.totalXP += amount;
    const newLevel = getUserLevel(stats.totalXP);
    
    stats.currentLevel = newLevel.level;
    stats.levelXP = stats.totalXP - newLevel.minXP;
    stats.nextLevelXP = newLevel.maxXP;

    this.saveUserStats(stats);
    this.logActivity({ type: 'login', timestamp: new Date().toISOString(), xp: amount, details: { reason } });

    // Check for level up
    if (newLevel.level > oldLevel.level) {
      const achievement: Achievement = {
        id: `level_up_${newLevel.level}`,
        type: 'level_up',
        title: `Level ${newLevel.level}!`,
        description: `You've reached ${newLevel.title}!`,
        xpReward: xpRewards.levelUp,
        timestamp: new Date().toISOString(),
        icon: 'star'
      };

      this.addAchievement(achievement);
      return achievement;
    }

    return null;
  }

  // Daily Streak Management
  checkDailyStreak(): { streak: number; isNewDay: boolean; streakBonus: number } {
    const stats = this.getUserStats();
    const today = new Date().toDateString();
    const lastLogin = stats.lastLoginDate;
    const todayDate = new Date(today);
    const lastLoginDate = lastLogin ? new Date(lastLogin) : null;

    let isNewDay = false;
    let streakBonus = 0;

    if (!lastLogin || !this.isSameDay(lastLoginDate, todayDate)) {
      // Check if it's the next day (streak continues)
      if (lastLogin && this.isNextDay(lastLoginDate, todayDate)) {
        stats.dailyStreak++;
        streakBonus = xpRewards.dailyStreak;
      } else if (lastLogin && !this.isSameDay(lastLoginDate, todayDate)) {
        // Streak broken
        stats.longestStreak = Math.max(stats.longestStreak, stats.dailyStreak);
        stats.dailyStreak = 1;
      } else {
        // First login
        stats.dailyStreak = 1;
      }

      stats.lastLoginDate = today;
      stats.totalLogins++;
      isNewDay = true;

      this.saveUserStats(stats);
      this.checkBadgeUnlocks();
    }

    return { streak: stats.dailyStreak, isNewDay, streakBonus };
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return date1.toDateString() === date2.toDateString();
  }

  private isNextDay(lastDate: Date, currentDate: Date): boolean {
    const nextDay = new Date(lastDate);
    nextDay.setDate(nextDay.getDate() + 1);
    return this.isSameDay(nextDay, currentDate);
  }

  // Badge Management
  checkBadgeUnlocks(): Badge[] {
    const stats = this.getUserStats();
    const unlockedBadges: Badge[] = [];

    allBadges.forEach(badge => {
      if (!stats.badgesUnlocked.includes(badge.id)) {
        let shouldUnlock = false;

        switch (badge.requirement.type) {
          case 'login':
            shouldUnlock = stats.totalLogins >= badge.requirement.value;
            break;
          case 'streak':
            shouldUnlock = stats.dailyStreak >= badge.requirement.value;
            break;
          case 'xp':
            shouldUnlock = stats.totalXP >= badge.requirement.value;
            break;
          case 'elements':
            shouldUnlock = stats.elementsDiscovered >= badge.requirement.value;
            break;
          case 'reactions':
            shouldUnlock = stats.reactionsCompleted >= badge.requirement.value;
            break;
          case 'quiz':
            shouldUnlock = stats.quizScore >= badge.requirement.value;
            break;
          case 'favorites':
            shouldUnlock = stats.favoritesCount >= badge.requirement.value;
            break;
          case 'special':
            // Special badges are handled manually
            break;
        }

        if (shouldUnlock) {
          badge.unlocked = true;
          badge.unlockedAt = new Date().toISOString();
          stats.badgesUnlocked.push(badge.id);
          unlockedBadges.push(badge);

          const achievement: Achievement = {
            id: `badge_${badge.id}`,
            type: 'badge',
            title: `Badge Unlocked!`,
            description: badge.name,
            xpReward: xpRewards.badgeUnlock,
            timestamp: new Date().toISOString(),
            icon: badge.icon
          };

          this.addAchievement(achievement);
          this.addXP(xpRewards.badgeUnlock, `Badge: ${badge.name}`);
        }
      }
    });

    this.saveUserStats(stats);
    return unlockedBadges;
  }

  getUnlockedBadges(): Badge[] {
    const stats = this.getUserStats();
    return allBadges.filter(badge => stats.badgesUnlocked.includes(badge.id));
  }

  // Achievement Management
  addAchievement(achievement: Achievement) {
    const stats = this.getUserStats();
    stats.achievements.push(achievement);
    this.saveUserStats(stats);
  }

  // Activity Tracking
  trackElementDiscovery(elementSymbol: string) {
    const stats = this.getUserStats();
    const discoveredKey = `discovered_elements_${this.username}`;
    const discovered = new Set(JSON.parse(localStorage.getItem(discoveredKey) || '[]'));
    
    if (!discovered.has(elementSymbol)) {
      discovered.add(elementSymbol);
      localStorage.setItem(discoveredKey, JSON.stringify(Array.from(discovered)));
      
      stats.elementsDiscovered = discovered.size;
      this.saveUserStats(stats);
      this.addXP(xpRewards.elementDiscover, `Discovered: ${elementSymbol}`);
      this.checkBadgeUnlocks();
    }
  }

  trackReactionCompletion(reactionId: string) {
    const stats = this.getUserStats();
    stats.reactionsCompleted++;
    this.saveUserStats(stats);
    this.addXP(xpRewards.reactionComplete, `Reaction: ${reactionId}`);
    this.checkBadgeUnlocks();
  }

  trackQuizCompletion(score: number, totalQuestions: number) {
    const stats = this.getUserStats();
    stats.totalQuizAttempts++;
    stats.quizScore = Math.round(((stats.quizScore * (stats.totalQuizAttempts - 1)) + score) / stats.totalQuizAttempts);
    this.saveUserStats(stats);
    
    const xpEarned = score === totalQuestions ? xpRewards.quizPerfect : xpRewards.quizComplete;
    this.addXP(xpEarned, `Quiz: ${score}/${totalQuestions}`);
    this.checkBadgeUnlocks();
  }

  trackFavoriteAdd() {
    const stats = this.getUserStats();
    stats.favoritesCount++;
    this.saveUserStats(stats);
    this.addXP(xpRewards.favoriteAdd, 'Favorite added');
    this.checkBadgeUnlocks();
  }

  private logActivity(event: ActivityEvent) {
    const activityKey = `activity_${this.username}`;
    const activities = JSON.parse(localStorage.getItem(activityKey) || '[]');
    activities.unshift(event);
    
    // Keep only last 100 activities
    if (activities.length > 100) {
      activities.splice(100);
    }
    
    localStorage.setItem(activityKey, JSON.stringify(activities));
  }

  // Leaderboard
  getLeaderboard(): LeaderboardEntry[] {
    const leaderboardKey = 'leaderboard';
    const leaderboard = JSON.parse(localStorage.getItem(leaderboardKey) || '[]');
    
    // Update current user's position
    const stats = this.getUserStats();
    const userEntry = leaderboard.find(entry => entry.username === this.username);
    
    if (userEntry) {
      userEntry.level = stats.currentLevel;
      userEntry.totalXP = stats.totalXP;
      userEntry.streak = stats.dailyStreak;
      userEntry.badges = stats.badgesUnlocked.length;
      userEntry.lastActive = new Date().toISOString();
    } else {
      leaderboard.push({
        rank: 0,
        username: this.username,
        level: stats.currentLevel,
        totalXP: stats.totalXP,
        streak: stats.dailyStreak,
        badges: stats.badgesUnlocked.length,
        lastActive: new Date().toISOString()
      });
    }

    // Sort and assign ranks
    leaderboard.sort((a: LeaderboardEntry, b: LeaderboardEntry) => b.totalXP - a.totalXP);
    leaderboard.forEach((entry, index) => entry.rank = index + 1);

    // Keep only top 50
    const top50 = leaderboard.slice(0, 50);
    localStorage.setItem(leaderboardKey, JSON.stringify(top50));

    return top50;
  }

  // Notifications
  getNotifications(): GamificationNotification[] {
    const notificationKey = `notifications_${this.username}`;
    return JSON.parse(localStorage.getItem(notificationKey) || '[]');
  }

  addNotification(notification: GamificationNotification) {
    const notificationKey = `notifications_${this.username}`;
    const notifications = this.getNotifications();
    notifications.unshift(notification);
    
    // Keep only last 50 notifications
    if (notifications.length > 50) {
      notifications.splice(50);
    }
    
    localStorage.setItem(notificationKey, JSON.stringify(notifications));
  }

  markNotificationAsRead(notificationId: string) {
    const notificationKey = `notifications_${this.username}`;
    const notifications = this.getNotifications();
    const notification = notifications.find(n => n.id === notificationId);
    
    if (notification) {
      notification.read = true;
      localStorage.setItem(notificationKey, JSON.stringify(notifications));
    }
  }

  // Stats Overview
  getStatsOverview() {
    const stats = this.getUserStats();
    const level = getUserLevel(stats.totalXP);
    const progress = ((stats.totalXP - level.minXP) / (level.maxXP - level.minXP)) * 100;
    
    return {
      ...stats,
      levelTitle: level.title,
      levelColor: level.color,
      levelProgress: progress,
      xpToNext: getXPToNextLevel(stats.totalXP),
      unlockedBadges: this.getUnlockedBadges(),
      totalBadges: allBadges.length,
      leaderboardPosition: this.getLeaderboard().find(e => e.username === this.username)?.rank || null
    };
  }
}

export default GamificationService;
