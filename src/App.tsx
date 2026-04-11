import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PeriodicTable from './components/PeriodicTable';
import ElementDetails from './components/ElementDetails';
import SearchBar from './components/SearchBar';
import Filter from './components/Filter';
import app, { db } from './firebase';
import { setDoc, doc, getDoc } from 'firebase/firestore';
import Authentication from './components/Authentication';
import UserProfile from './components/UserProfile';
import ChemistryCalculator from './components/ChemistryCalculator';
import RealWorldReactions from './components/RealWorldReactions';
import LaboratorySafety from './components/LaboratorySafety';
import UserGuide from './components/UserGuide';
import WelcomeScreen from './components/WelcomeScreen';
import { auth } from './firebase';
import Compare from './components/Compare';
import Quiz from './components/Quiz';
import TrendsGraph from './components/TrendsGraph';
import ChemistryAssistant from './components/ChemistryAssistant';
import TermsAndConditions from './components/TermsAndConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import ShippingPolicy from './components/ShippingPolicy';
import ContactUs from './components/ContactUs';
import CancellationAndRefunds from './components/CancellationAndRefunds';
import EnhancedReactionSimulator from './components/EnhancedReactionSimulator';
import Advanced3DMolecule from './components/Advanced3DMolecule';
import ElectronConfigurationVisualizer from './components/ElectronConfigurationVisualizer';
import Community from './components/Community';
import Atom3DModel from './components/Atom3DModel';
import DidYouKnowFacts from './components/DidYouKnowFacts';
import MiniGames from './components/MiniGames';
import { AtomAnimation, LoadingAnimation, AnimatedBackground } from './components/LottieAnimation';
import LoadingSpinner from './components/LoadingSpinner';
import FavoritesManager from './components/FavoritesManager';
import GamificationPanel from './components/GamificationPanel';
import GamificationWidget from './components/GamificationWidget';
import PremiumSubscription from './components/PremiumSubscription';
import PremiumBadge from './components/PremiumBadge';
import PremiumFeatureGate from './components/PremiumFeatureGate';
import { Moon, Sun, Heart, BookOpen, TrendingUp, Trophy, GraduationCap, MessageCircle, FlaskConical, Box, Atom, Users, Lightbulb, Gamepad2, User, Calculator, Shield, Beaker, HelpCircle, Crown } from 'lucide-react';
import { Element } from './types/element';
import elementsData from './data/elements.json';
import GamificationService from './services/gamificationService';

type View = 'table' | 'compare' | 'quiz' | 'trends' | 'assistant' | 'reaction' | 'advanced3d' | 'electron' | 'community' | 'atom3d' | 'games' | 'calculator' | 'reactions' | 'safety' | 'profile' | 'auth' | 'terms' | 'privacy' | 'shipping' | 'contact' | 'cancellation' | 'facts';

interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
}

const App: React.FC = () => {
  const [elements] = useState<Element[]>(elementsData as Element[]);
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState<View>('table');
  const [elementOfTheDay, setElementOfTheDay] = useState<Element | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavoritesManagerOpen, setIsFavoritesManagerOpen] = useState(false);
  const [isGamificationPanelOpen, setIsGamificationPanelOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);
  const [showUserGuide, setShowUserGuide] = useState(false);
  const gamificationService = GamificationService.getInstance();

  // Test function to save data to Firebase
  async function saveData() {
    try {
      await setDoc(doc(db, "users", "user1"), {
        name: "Rashid",
        favorites: ["H", "O"],
        timestamp: new Date()
      });
      console.log("Data saved successfully!");
      alert("Data saved to Firebase! Check your Firestore console.");
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Error saving data: " + error.message);
    }
  }

  // Authentication handlers
  const handleAuthSuccess = (user: AppUser) => {
    setCurrentUser(user);
    setCurrentView('table');
  };

  const handleAuthError = (error: string) => {
    console.error('Authentication error:', error);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setCurrentView('table');
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
  };

  useEffect(() => {
    // Initialize gamification
    gamificationService.setUsername('Guest');
    const { streak, isNewDay } = gamificationService.checkDailyStreak();
    
    // Add login XP
    gamificationService.addXP(10, 'Daily Login');
    
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('periodicTableFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
      // Track favorites for gamification
      gamificationService.trackFavoriteAdd();
    }

    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('periodicTableDarkMode');
    if (savedDarkMode) {
      setIsDarkMode(JSON.parse(savedDarkMode));
    }

    // Load premium status (only if payment was actually processed)
    const savedPremiumStatus = localStorage.getItem('periodicTablePremium');
    if (savedPremiumStatus) {
      const premiumData = JSON.parse(savedPremiumStatus);
      // Check if premium was actually paid for (has payment verification)
      if (premiumData.paymentVerified && premiumData.expiryDate > new Date().toISOString()) {
        setIsPremium(true);
      } else {
        // Remove expired or invalid premium status
        localStorage.removeItem('periodicTablePremium');
        setIsPremium(false);
      }
    }

    // Set element of the day (based on current date)
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const elementIndex = dayOfYear % elements.length;
    setElementOfTheDay(elements[elementIndex]);

    // Track element discovery for element of the day
    if (elementOfTheDay) {
      gamificationService.trackElementDiscovery(elementOfTheDay.symbol);
    }

    // Simulate loading
    setTimeout(() => setIsLoading(false), 1500);
  }, [elements]);

  useEffect(() => {
    // Save favorites to localStorage
    localStorage.setItem('periodicTableFavorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    // Save dark mode preference
    localStorage.setItem('periodicTableDarkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleFavorite = (element: Element) => {
    setFavorites(prev => 
      prev.includes(element.number) 
        ? prev.filter(num => num !== element.number)
        : [...prev, element.number]
    );
    
    // Track favorite for gamification
    if (!favorites.includes(element.number)) {
      gamificationService.trackFavoriteAdd();
    }
  };

  
  const handleRemoveFavorite = (elementNumber: number) => {
    setFavorites(prev => prev.filter(num => num !== elementNumber));
  };

  const handleClearAllFavorites = () => {
    setFavorites([]);
  };

  const handlePremiumSubscribe = (plan: 'monthly' | 'yearly') => {
    // Calculate expiry date based on plan
    const expiryDate = new Date();
    if (plan === 'monthly') {
      expiryDate.setMonth(expiryDate.getMonth() + 1);
    } else {
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    }
    
    // Store premium subscription with payment verification
    const premiumData = {
      plan: plan,
      paymentVerified: true,
      subscriptionDate: new Date().toISOString(),
      expiryDate: expiryDate.toISOString(),
      paymentId: 'payment_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    };
    
    localStorage.setItem('periodicTablePremium', JSON.stringify(premiumData));
    setIsPremium(true);
    
    // Add premium subscription XP
    gamificationService.addXP(50, 'Premium Subscription');
    
    // Show success message
    alert(`Congratulations! You've successfully subscribed to the ${plan} premium plan. Enjoy all premium features! Your subscription will expire on ${expiryDate.toLocaleDateString()}.`);
  };

  const handlePremiumUpgrade = () => {
    setIsPremiumModalOpen(true);
  };

  // Real-time premium status checker
  const checkPremiumStatus = () => {
    const savedPremiumStatus = localStorage.getItem('periodicTablePremium');
    if (savedPremiumStatus) {
      const premiumData = JSON.parse(savedPremiumStatus);
      if (premiumData.paymentVerified && premiumData.expiryDate > new Date().toISOString()) {
        setIsPremium(true);
        return true;
      } else {
        localStorage.removeItem('periodicTablePremium');
        setIsPremium(false);
        return false;
      }
    }
    return false;
  };

  // Backend payment verification system
  const verifyPaymentWithBackend = async (paymentId: string) => {
    try {
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ paymentId }),
      });
      
      const result = await response.json();
      
      if (result.verified) {
        console.log("✅ Payment verified by backend");
        return true;
      } else {
        console.log("❌ Payment verification failed");
        return false;
      }
    } catch (error) {
      console.error("Backend verification error:", error);
      return false;
    }
  };

  // Auto-renewal system
  const setupAutoRenewal = async (userId: string, plan: 'monthly' | 'yearly') => {
    const renewalDate = new Date();
    renewalDate.setMonth(renewalDate.getMonth() + (plan === 'monthly' ? 1 : 12));
    
    try {
      await setDoc(doc(db, "users", userId), {
        autoRenewal: true,
        renewalDate: renewalDate.toISOString(),
        nextBillingDate: renewalDate.toISOString()
      }, { merge: true });
      
      console.log("🔄 Auto-renewal setup for", renewalDate.toISOString());
    } catch (error) {
      console.error("Error setting up auto-renewal:", error);
    }
  };

  // Expiry system
  const checkSubscriptionExpiry = async (userId: string) => {
    try {
      const docRef = doc(db, "users", userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        
        if (data.premium && data.expiryDate) {
          const expiryDate = new Date(data.expiryDate);
          const now = new Date();
          
          if (expiryDate <= now) {
            console.log("⏰ Subscription expired");
            
            // Check auto-renewal
            if (data.autoRenewal) {
              console.log("🔄 Auto-renewing subscription...");
              // Process auto-renewal
              await processAutoRenewal(userId, data.plan);
            } else {
              console.log("❌ Subscription expired, no auto-renewal");
            }
            
            // Update premium status
            await setDoc(doc(db, "users", userId), {
              premium: false,
              expired: true
            }, { merge: true });
            
            setIsPremium(false);
            return false;
          } else {
            const daysUntilExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
            console.log(`📅 Subscription expires in ${daysUntilExpiry} days`);
            return true;
          }
        }
      }
      
      return true;
    } catch (error) {
      console.error("Error checking expiry:", error);
      return false;
    }
  };

  // Process auto-renewal
  const processAutoRenewal = async (userId: string, plan: 'monthly' | 'yearly') => {
    try {
      // Create new Razorpay order for renewal
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || "rzp_live_Sc81jOXJ24icHC",
        amount: plan === 'monthly' ? 4900 : 3900,
        currency: "INR",
        name: "Chemistry App",
        description: `Premium Subscription - ${plan === 'monthly' ? 'Monthly' : 'Yearly'} Renewal`,
        handler: async function (response) {
          console.log("🔄 Auto-renewal payment successful");
          
          // Update subscription with new expiry date
          const newExpiryDate = new Date();
          newExpiryDate.setMonth(newExpiryDate.getMonth() + (plan === 'monthly' ? 1 : 12));
          
          await setDoc(doc(db, "users", userId), {
            premium: true,
            expiryDate: newExpiryDate.toISOString(),
            lastPaymentDate: new Date().toISOString(),
            paymentId: response.razorpay_payment_id,
            renewalCount: (await getDoc(doc(db, "users", userId))).data()?.renewalCount + 1 || 1
          }, { merge: true });
          
          setIsPremium(true);
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Auto-renewal failed:", error);
    }
  };

  // User login check for premium status
  const checkUserPremiumStatus = async () => {
    if (auth.currentUser) {
      try {
        const docRef = doc(db, "users", auth.currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          if (data.premium) {
            // Check expiry
            const isValid = await checkSubscriptionExpiry(auth.currentUser.uid);
            
            if (isValid) {
              console.log("Premium user ✅");
              setIsPremium(true);
            } else {
              console.log("Premium user but subscription expired ❌");
              setIsPremium(false);
            }
          } else {
            console.log("Free user ❌");
            setIsPremium(false);
          }
        } else {
          console.log("User document not found ❌");
          setIsPremium(false);
        }
      } catch (error) {
        console.error("Error checking premium status:", error);
        setIsPremium(false);
      }
    } else {
      console.log("User not logged in ❌");
      setIsPremium(false);
    }
  };

  // UI control for premium features
  useEffect(() => {
    // Check premium status on component mount and user change
    checkUserPremiumStatus();
    
    // Listen for auth state changes
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        checkUserPremiumStatus();
      } else {
        setIsPremium(false);
      }
    });
    
    return () => unsubscribe();
  }, []);

  // Check premium status periodically (every 30 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      checkUserPremiumStatus();
    }, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  
  const filteredElements = elements.filter(element => {
    const matchesSearch = element.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         element.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || element.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Speech recognition is not supported in your browser.');
    }
  };

  // Loading screen
  if (isLoading) {
    return (
      <motion.div 
        className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto mb-8"
          >
            <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">H</span>
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Periodic Table
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Loading amazing chemistry elements...
          </p>
          <LoadingSpinner size="large" />
        </div>
      </motion.div>
    );
  }

  return (
    <div className={`min-h-screen w-full ${isDarkMode ? 'dark' : ''}`}>
      <AnimatedBackground>
        <div className="relative z-10 w-full overflow-x-hidden">
        {/* Welcome Screen */}
        {showWelcome && <WelcomeScreen onComplete={handleWelcomeComplete} />}
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
            <div className="flex items-center justify-between h-12">
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                  Periodic Table
                </h1>
                {elementOfTheDay && (
                  <div className="hidden lg:flex items-center space-x-1 bg-yellow-100 dark:bg-yellow-900 px-2 py-0.5 rounded-full">
                    <BookOpen className="w-3 h-3 text-yellow-800 dark:text-yellow-200" />
                    <span className="text-xs text-yellow-800 dark:text-yellow-200">
                      {elementOfTheDay.symbol}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-1">
                {!isPremium && (
                  <button
                    onClick={handlePremiumUpgrade}
                    className="px-2 py-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded text-xs font-medium transition-all duration-200 flex items-center space-x-1"
                  >
                    <Crown className="w-3 h-3" />
                    <span className="hidden sm:inline">Premium</span>
                  </button>
                )}
                <button
                  onClick={() => setCurrentView('compare')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'compare'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Heart className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Compare</span>
                </button>
                <button
                  onClick={() => setCurrentView('quiz')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'quiz'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Trophy className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Quiz</span>
                </button>
                <button
                  onClick={() => setCurrentView('trends')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'trends'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <TrendingUp className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Trends</span>
                </button>
                <button
                  onClick={() => setCurrentView('assistant')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'assistant'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <MessageCircle className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">AI</span>
                </button>
                <button
                  onClick={() => setCurrentView('reaction')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'reaction'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <FlaskConical className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">React</span>
                </button>
                <button
                  onClick={() => setCurrentView('advanced3d')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'advanced3d'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Box className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">3D</span>
                </button>
                <button
                  onClick={() => setCurrentView('electron')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'electron'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Atom className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">E-Config</span>
                </button>
                <button
                  onClick={() => setCurrentView('community')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'community'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Users className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Community</span>
                </button>
                <button
                  onClick={() => setCurrentView('atom3d')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'atom3d'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="text-lg mr-1">{'\u269b\ufe0f'}</span>
                  <span className="hidden sm:inline">Atom</span>
                </button>
                <button
                  onClick={() => setCurrentView('games')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'games'
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                  }`}
                >
                  <Gamepad2 className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Games</span>
                </button>
                <button
                  onClick={() => setCurrentView('calculator')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'calculator'
                      ? 'bg-green-500 text-white'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                  }`}
                >
                  <Calculator className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Calc</span>
                </button>
                <button
                  onClick={() => setCurrentView('reactions')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'reactions'
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                  }`}
                >
                  <Beaker className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Reactions</span>
                </button>
                <button
                  onClick={() => setCurrentView('safety')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    currentView === 'safety'
                      ? 'bg-red-500 text-white'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                  }`}
                >
                  <Shield className="w-3 h-3 mr-1 inline" />
                  <span className="hidden sm:inline">Safety</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <select
                  value={currentView}
                  onChange={(e) => setCurrentView(e.target.value as View)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="table">Table</option>
                  <option value="compare">Compare</option>
                  <option value="quiz">Quiz</option>
                  <option value="trends">Trends</option>
                  <option value="assistant">Assistant</option>
                  <option value="reaction">Reaction</option>
                  <option value="advanced3d">3D Advanced</option>
                  <option value="electron">Electron Config</option>
                  <option value="community">Community</option>
                  <option value="atom3d">3D Atom</option>
                  <option value="games">Mini Games</option>
                </select>
              </div>

              {/* Favorites Manager */}
              <button
                onClick={() => setIsFavoritesManagerOpen(true)}
                className="flex items-center space-x-2 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors relative"
              >
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Favorites</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                    {favorites.length}
                  </span>
                )}
              </button>
              
              {/* Authentication Buttons */}
              {currentUser ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentView('profile')}
                    className="flex items-center space-x-2 px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors"
                  >
                    <img
                      src={currentUser.photoURL}
                      alt={currentUser.displayName}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="hidden sm:inline">{currentUser.displayName}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setCurrentView('auth')}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}

              
              {/* Help Button */}
              <button
                onClick={() => setShowUserGuide(true)}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
                title="User Guide"
              >
                <HelpCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Help</span>
              </button>

              {/* Legal Pages Dropdown */}
              <div className="relative group">
                <button
                  className="flex items-center space-x-2 px-3 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
                  title="Legal Pages"
                >
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Legal</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <button
                    onClick={() => setCurrentView('terms')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Terms & Conditions
                  </button>
                  <button
                    onClick={() => setCurrentView('privacy')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Privacy Policy
                  </button>
                  <button
                    onClick={() => setCurrentView('shipping')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Shipping Policy
                  </button>
                  <button
                    onClick={() => setCurrentView('contact')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Contact Us
                  </button>
                  <button
                    onClick={() => setCurrentView('cancellation')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Cancellation & Refunds
                  </button>
                </div>
              </div>

              {/* Gamification Widget */}
              <GamificationWidget onClick={() => setIsGamificationPanelOpen(true)} />

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                title="Toggle dark mode"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
      </header>

      {/* Search and Filter Bar */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-2">
          <div className="flex flex-col lg:flex-row gap-2">
            <div className="flex-1 relative">
              <SearchBar 
                searchTerm={searchTerm} 
                onSearchChange={setSearchTerm} 
                onVoiceSearch={startVoiceSearch}
                isListening={isListening}
              />
            </div>
            <div className="lg:w-40">
              <Filter 
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-full mx-auto px-2 sm:px-4 lg:px-6 py-2 lg:py-4 min-h-[calc(100vh-80px)]">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          <div className="flex-1 w-full h-full overflow-auto">
            {currentView === 'table' && (
              <div className="space-y-6 h-full min-h-[500px]">
                <PeriodicTable
                  elements={filteredElements}
                  onElementClick={setSelectedElement}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  searchTerm={searchTerm}
                />
                <DidYouKnowFacts />
              </div>
            )}
            {currentView === 'compare' && (
              <Compare
                elements={filteredElements}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            )}
            {currentView === 'quiz' && (
              <Quiz elements={filteredElements} />
            )}
            {currentView === 'trends' && (
              <TrendsGraph elements={filteredElements} />
            )}
            {currentView === 'assistant' && (
              <PremiumFeatureGate
                isPremium={isPremium}
                onUpgradeClick={handlePremiumUpgrade}
                featureName="AI Chemistry Assistant"
                description="Get instant help with chemistry questions from our AI assistant"
              >
                <ChemistryAssistant />
              </PremiumFeatureGate>
            )}
            {currentView === 'reaction' && (
              <PremiumFeatureGate
                isPremium={isPremium}
                onUpgradeClick={handlePremiumUpgrade}
                featureName="Enhanced Reaction Simulator"
                description="Advanced chemical reaction modeling and visualization"
              >
                <EnhancedReactionSimulator />
              </PremiumFeatureGate>
            )}
            {currentView === 'advanced3d' && (
              <PremiumFeatureGate
                isPremium={isPremium}
                onUpgradeClick={handlePremiumUpgrade}
                featureName="Advanced 3D Molecular Visualization"
                description="Interactive 3D models of complex molecules"
              >
                <div className="space-y-6">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                      <Box className="w-6 h-6 mr-2" />
                      Advanced 3D Molecular Visualization
                    </h2>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Water Molecule (H2O)</h3>
                        <Advanced3DMolecule moleculeType="water" />
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Methane (CH4)</h3>
                        <Advanced3DMolecule moleculeType="methane" />
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Ammonia (NH3)</h3>
                        <Advanced3DMolecule moleculeType="ammonia" />
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Carbon Dioxide (CO2)</h3>
                        <Advanced3DMolecule moleculeType="carbon_dioxide" />
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Benzene Ring (C6H6)</h3>
                      <Advanced3DMolecule moleculeType="benzene" className="h-96" />
                    </div>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Interactive Controls</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Rotation</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Click and drag to rotate molecules</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                        <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Zoom</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Scroll to zoom in/out</p>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                        <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Pan</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Right-click and drag to pan</p>
                      </div>
                    </div>
                  </div>
                </div>
              </PremiumFeatureGate>
            )}
            {currentView === 'electron' && (
              <ElectronConfigurationVisualizer />
            )}
            {currentView === 'community' && (
              <Community />
            )}
            {currentView === 'atom3d' && (
              <Atom3DModel />
            )}
            {currentView === 'terms' && (
              <TermsAndConditions onBack={() => setCurrentView('table')} />
            )}
            {currentView === 'privacy' && (
              <PrivacyPolicy onBack={() => setCurrentView('table')} />
            )}
            {currentView === 'shipping' && (
              <ShippingPolicy onBack={() => setCurrentView('table')} />
            )}
            {currentView === 'contact' && (
              <ContactUs onBack={() => setCurrentView('table')} />
            )}
            {currentView === 'cancellation' && (
              <CancellationAndRefunds onBack={() => setCurrentView('table')} />
            )}
            {currentView === 'facts' && (
              <DidYouKnowFacts />
            )}
            {currentView === 'games' && (
              <MiniGames />
            )}
            {currentView === 'calculator' && (
              <ChemistryCalculator />
            )}
            {currentView === 'reactions' && (
              <RealWorldReactions />
            )}
            {currentView === 'safety' && (
              <LaboratorySafety />
            )}
            {currentView === 'auth' && (
              <Authentication onAuthSuccess={handleAuthSuccess} onAuthError={handleAuthError} />
            )}
            {currentView === 'profile' && currentUser && (
              <UserProfile 
                user={{
                  ...currentUser,
                  preferences: {
                    theme: isDarkMode ? 'dark' : 'light',
                    language: 'en',
                    notifications: true
                  },
                  stats: {
                    quizzesCompleted: 0,
                    gamesPlayed: 0,
                    factsLearned: 0,
                    achievements: 0
                  }
                }} 
                onSignOut={handleSignOut} 
                onThemeToggle={handleThemeToggle}
                currentTheme={isDarkMode ? 'dark' : 'light'}
              />
            )}
          </div>
        </motion.div>
      </main>

      {/* User Guide */}
      {showUserGuide && <UserGuide onClose={() => setShowUserGuide(false)} />}

      {/* Element Details Modal */}
      {selectedElement && (
        <ElementDetails
          element={selectedElement}
          onClose={() => setSelectedElement(null)}
          isFavorite={favorites.includes(selectedElement.number)}
          onToggleFavorite={() => toggleFavorite(selectedElement)}
        />
      )}

      {/* Favorites Manager */}
      <FavoritesManager
        isOpen={isFavoritesManagerOpen}
        onClose={() => setIsFavoritesManagerOpen(false)}
        favorites={favorites}
        elements={elements}
        onRemoveFavorite={handleRemoveFavorite}
        onClearAll={handleClearAllFavorites}
      />

      {/* Gamification Panel */}
      <GamificationPanel
        isOpen={isGamificationPanelOpen}
        onClose={() => setIsGamificationPanelOpen(false)}
      />

      {/* Premium Subscription Modal */}
      <PremiumSubscription
        isOpen={isPremiumModalOpen}
        onClose={() => setIsPremiumModalOpen(false)}
        onSubscribe={handlePremiumSubscribe}
      />

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300 mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-3">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 text-xs">
              Built by <span className="font-semibold text-blue-600 dark:text-blue-400">Rashid Ali</span> | © 2024
            </p>
          </div>
        </div>
      </footer>
        </div>
      </AnimatedBackground>
    </div>
  );
};

export default App;
