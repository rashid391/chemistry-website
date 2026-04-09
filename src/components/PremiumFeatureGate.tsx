import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Crown, Lock, Sparkles, AlertCircle } from 'lucide-react';
import PremiumBadge from './PremiumBadge';
import { auth } from '../firebase';

interface PremiumFeatureGateProps {
  isPremium: boolean;
  children: React.ReactNode;
  onUpgradeClick: () => void;
  featureName: string;
  description?: string;
}

const PremiumFeatureGate: React.FC<PremiumFeatureGateProps> = ({
  isPremium,
  children,
  onUpgradeClick,
  featureName,
  description = "This feature is available for premium users only"
}) => {
  const [realTimePremium, setRealTimePremium] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);

  // Real-time premium status verification from Firebase
  const verifyPremiumStatus = async () => {
    setCheckingStatus(true);
    
    if (auth.currentUser) {
      try {
        const { doc, getDoc } = await import('firebase/firestore');
        const { db } = await import('../firebase');
        
        const docRef = doc(db, "users", auth.currentUser.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const userData = docSnap.data();
          
          if (userData.premium) {
            // Check expiry date
            if (userData.expiryDate) {
              const expiryDate = new Date(userData.expiryDate);
              const now = new Date();
              
              if (expiryDate > now) {
                setRealTimePremium(true);
                console.log("Premium user ✅");
              } else {
                setRealTimePremium(false);
                console.log("Premium user but subscription expired ❌");
              }
            } else {
              setRealTimePremium(true);
              console.log("Premium user ✅");
            }
          } else {
            setRealTimePremium(false);
            console.log("Free user ❌");
          }
        } else {
          setRealTimePremium(false);
          console.log("User document not found ❌");
        }
      } catch (error) {
        console.error('Error verifying premium status:', error);
        setRealTimePremium(false);
      }
    } else {
      setRealTimePremium(false);
      console.log("User not logged in ❌");
    }
    
    setCheckingStatus(false);
  };

  // Check premium status on mount and periodically
  useEffect(() => {
    verifyPremiumStatus();
    
    // Check every 10 seconds for real-time verification
    const interval = setInterval(verifyPremiumStatus, 10000);
    
    return () => clearInterval(interval);
  }, []);

  // Use real-time verification instead of prop
  const hasPremiumAccess = realTimePremium && !checkingStatus;

  if (hasPremiumAccess) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* Blurred/Disabled Content */}
      <div className="filter blur-sm opacity-50 pointer-events-none">
        {children}
      </div>
      
      {/* Premium Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg"
      >
        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-sm mx-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 mx-auto mb-4"
          >
            <Crown className="w-full h-full text-yellow-500" />
          </motion.div>
          
          <PremiumBadge size="lg" animated={true} className="mb-4" />
          
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            {featureName}
          </h3>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            {description}
          </p>
          
          {checkingStatus && (
            <div className="mb-4 flex items-center justify-center space-x-2 text-blue-600 dark:text-blue-400">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4"
              >
                <AlertCircle className="w-full h-full" />
              </motion.div>
              <span className="text-xs">Verifying payment status...</span>
            </div>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onUpgradeClick}
            disabled={checkingStatus}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{checkingStatus ? 'Checking...' : 'Upgrade to Premium'}</span>
          </motion.button>
          
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
              <Lock className="w-3 h-3" />
              <span>Payment verification required</span>
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500">
              Premium features are unlocked only after successful payment
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PremiumFeatureGate;
