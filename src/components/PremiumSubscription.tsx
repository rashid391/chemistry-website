import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Star, Check, X, Sparkles, Gift, Zap, Shield, Trophy, CreditCard, Lock, AlertCircle } from 'lucide-react';
import PremiumBadge from './PremiumBadge';
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from '../firebase';

// TypeScript declaration for Razorpay
declare global {
  interface Window {
    Razorpay: any;
  }
}

interface PremiumSubscriptionProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: (plan: 'monthly' | 'yearly') => void;
}

const PremiumSubscription: React.FC<PremiumSubscriptionProps> = ({ isOpen, onClose, onSubscribe }) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'plan' | 'payment' | 'processing' | 'success' | 'error'>('plan');
  const [errorMessage, setErrorMessage] = useState('');

  const premiumFeatures = [
    { icon: Sparkles, text: "Advanced 3D Molecular Visualization", description: "Interactive 3D models of complex molecules" },
    { icon: Zap, text: "AI Chemistry Assistant", description: "Get instant help with chemistry questions" },
    { icon: Shield, text: "Ad-Free Experience", description: "Focus on learning without distractions" },
    { icon: Trophy, text: "Exclusive Mini-Games", description: "Premium chemistry learning games" },
    { icon: Gift, text: "Element of the Day Analysis", description: "Deep insights into daily elements" },
    { icon: Star, text: "Advanced Reaction Simulator", description: "Complex chemical reaction modeling" }
  ];

  const handleSubscribe = () => {
    setShowPaymentForm(true);
    setPaymentStep('payment');
  };

  const initializeRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const processRazorpayPayment = async () => {
    setIsProcessing(true);
    setPaymentStep('processing');

    try {
      // Initialize Razorpay
      const res = await initializeRazorpay();
      if (!res) {
        setPaymentStep('error');
        setErrorMessage('Razorpay failed to load. Please try again.');
        setIsProcessing(false);
        return;
      }

      // Create Razorpay order options with user's configuration
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || "rzp_live_Sc81jOXJ24icHC",
        amount: 4900, // 49 rupees in paise
        currency: "INR",
        name: "Chemistry App",
        description: "Premium Subscription",
        handler: async function (response) {
          alert("Payment Successful!");
          
          // Send payment_id to backend for verification
          try {
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                paymentId: response.razorpay_payment_id,
                userId: auth.currentUser?.uid || "anonymous",
                plan: selectedPlan
              }),
            });

            const result = await verifyResponse.json();

            if (result.verified && result.premium) {
              console.log("Payment verified by backend, premium status updated");
              
              // Update local premium status immediately
              if (typeof window !== 'undefined') {
                localStorage.setItem('periodicTablePremium', JSON.stringify({
                  premium: true,
                  expiryDate: result.expiryDate,
                  paymentVerified: true,
                  plan: selectedPlan
                }));
              }

              setPaymentStep('success');
              setTimeout(() => {
                onSubscribe(selectedPlan);
                onClose();
                resetForm();
              }, 2000);
            } else {
              console.error("Payment verification failed:", result.error);
              setPaymentStep('error');
              setErrorMessage('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error("Backend verification error:", error);
            setPaymentStep('error');
            setErrorMessage('Payment verification failed. Please try again.');
          }
        },
        modal: {
          ondismiss: function () {
            setPaymentStep('payment');
            setIsProcessing(false);
          }
        }
      };

      // Open Razorpay checkout with exact code
      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error('Razorpay payment error:', error);
      setPaymentStep('error');
      setErrorMessage('Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };

  const resetForm = () => {
    setShowPaymentForm(false);
    setPaymentStep('plan');
    setErrorMessage('');
  };

  const pay = () => {
    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID || "rzp_live_Sc81jOXJ24icHC",
      amount: 4900, // 49 rupees in paise
      currency: "INR",
      name: "Chemistry App",
      description: "Premium Subscription",
      handler: async function (response) {
        alert("Payment Successful!");
        
        // Send payment_id to backend for verification
        try {
          const verifyResponse = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              paymentId: response.razorpay_payment_id,
              userId: auth.currentUser?.uid || "anonymous",
              plan: selectedPlan
            }),
          });

          const result = await verifyResponse.json();

          if (result.verified && result.premium) {
            console.log("Payment verified by backend, premium status updated");
            
            // Update local premium status immediately
            if (typeof window !== 'undefined') {
              localStorage.setItem('periodicTablePremium', JSON.stringify({
                premium: true,
                expiryDate: result.expiryDate,
                paymentVerified: true,
                plan: selectedPlan
              }));
            }

            setPaymentStep('success');
            setTimeout(() => {
              onSubscribe(selectedPlan);
              onClose();
              resetForm();
            }, 2000);
          } else {
            console.error("Payment verification failed:", result.error);
            setPaymentStep('error');
            setErrorMessage('Payment verification failed. Please contact support.');
          }
        } catch (error) {
          console.error("Backend verification error:", error);
          setPaymentStep('error');
          setErrorMessage('Payment verification failed. Please try again.');
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 p-8 rounded-t-2xl">
            <button
              onClick={paymentStep === 'plan' ? onClose : resetForm}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-4"
              >
                <Crown className="w-full h-full text-yellow-300" />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {paymentStep === 'plan' && 'Unlock Premium Features'}
                {paymentStep === 'payment' && 'Complete Your Payment'}
                {paymentStep === 'processing' && 'Processing Payment...'}
                {paymentStep === 'success' && 'Payment Successful!'}
                {paymentStep === 'error' && 'Payment Failed'}
              </h2>
              <p className="text-blue-100">
                {paymentStep === 'plan' && 'Take your chemistry learning to the next level'}
                {paymentStep === 'payment' && 'Enter your payment details securely'}
                {paymentStep === 'processing' && 'Please wait while we process your payment'}
                {paymentStep === 'success' && 'Welcome to Premium! Enjoy all features.'}
                {paymentStep === 'error' && 'There was an issue with your payment'}
              </p>
            </div>
          </div>

          <div className="p-8">
            {paymentStep === 'plan' && (
              <>
                {/* Pricing Plans */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Monthly Plan */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      selectedPlan === 'monthly'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-purple-300'
                    }`}
                    onClick={() => setSelectedPlan('monthly')}
                  >
                    {selectedPlan === 'monthly' && (
                      <div className="absolute top-3 right-3">
                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Monthly</h3>
                      <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                        <span className="text-2xl">-</span>49
                      </div>
                      <div className="text-gray-600 dark:text-gray-400 mb-4">
                        per month
                      </div>
                      <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                        Students ke liye cheap! 
                      </div>
                    </div>
                  </motion.div>

                  {/* Yearly Plan */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      selectedPlan === 'yearly'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-purple-300'
                    }`}
                    onClick={() => setSelectedPlan('yearly')}
                  >
                    {selectedPlan === 'yearly' && (
                      <div className="absolute top-3 right-3">
                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    )}
                    
                    <div className="absolute top-3 left-3">
                      <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        SAVE 20%
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Yearly</h3>
                      <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                        <span className="text-2xl">-</span>39
                      </div>
                      <div className="text-gray-600 dark:text-gray-400 mb-4">
                        per month
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Billed annually
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Features List */}
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                    What you'll get:
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {premiumFeatures.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="flex-shrink-0 w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                          <feature.icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                            {feature.text}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {feature.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubscribe}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Crown className="w-5 h-5" />
                  <span>Subscribe to Premium</span>
                </motion.button>

                {/* Trust Indicators */}
                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Shield className="w-4 h-4" />
                      <span>Secure Payment</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <X className="w-4 h-4" />
                      <span>Cancel Anytime</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>30-Day Guarantee</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {paymentStep === 'payment' && (
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <CreditCard className="w-5 h-5 text-purple-600" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Payment Details</h3>
                  </div>
                  
                  <div className="text-center py-8">
                    <div className="mb-6">
                      <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                        <CreditCard className="w-10 h-10 text-purple-600" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        Secure Payment with Razorpay
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        You will be redirected to Razorpay's secure payment gateway
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-600">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-600 dark:text-gray-400">Subscription Plan</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          Premium Subscription
                        </span>
                      </div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-600 dark:text-gray-400">Amount</span>
                        <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          49
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Currency</span>
                        <span className="font-semibold text-gray-900 dark:text-white">INR</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 space-y-3">
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                        <Shield className="w-4 h-4" />
                        <span>256-bit SSL Encryption</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                        <Lock className="w-4 h-4" />
                        <span>PCI DSS Compliant</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                        <Check className="w-4 h-4" />
                        <span>Multiple Payment Options</span>
                      </div>
                    </div>
                  </div>
                </div>

                {errorMessage && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <p className="text-red-700 dark:text-red-400">{errorMessage}</p>
                    </div>
                  </div>
                )}

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-5 h-5 text-blue-600" />
                    <p className="text-blue-700 dark:text-blue-400 text-sm">
                      Your payment is processed securely through Razorpay. We never store your payment information.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={resetForm}
                    className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Back
                  </button>
                  
                  <button onClick={pay} className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2">
                    <CreditCard className="w-5 h-5" />
                    <span>Buy Premium 49</span>
                  </button>
                </div>
              </div>
            )}

            {paymentStep === 'processing' && (
              <div className="text-center py-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 mx-auto mb-4"
                >
                  <CreditCard className="w-full h-full text-purple-600" />
                </motion.div>
                <p className="text-lg text-gray-600 dark:text-gray-400">Processing your payment...</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">This usually takes a few seconds</p>
              </div>
            )}

            {paymentStep === 'success' && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="w-16 h-16 mx-auto mb-4 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center"
                >
                  <Check className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Welcome to Premium! You now have access to all premium features.
                </p>
                <div className="text-sm text-green-600 dark:text-green-400">
                  Redirecting you to premium features...
                </div>
              </div>
            )}

            {paymentStep === 'error' && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"
                >
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Failed</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {errorMessage || 'There was an issue processing your payment. Please try again.'}
                </p>
                <button
                  onClick={() => setPaymentStep('payment')}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PremiumSubscription;
