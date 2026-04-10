import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, RefreshCw, AlertTriangle, Clock, DollarSign } from 'lucide-react';

interface CancellationAndRefundsProps {
  onBack: () => void;
}

const CancellationAndRefunds: React.FC<CancellationAndRefundsProps> = ({ onBack }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sections = [
    {
      icon: CreditCard,
      title: "Cancellation Policy",
      content: "You can cancel your premium subscription at any time. Cancellation takes effect at the end of the current billing period."
    },
    {
      icon: DollarSign,
      title: "Refund Policy",
      content: "We offer a 30-day money-back guarantee for new subscriptions. Refunds are processed within 7-10 business days."
    },
    {
      icon: Clock,
      title: "Billing Cycle",
      content: "Monthly subscriptions are billed every 30 days. Yearly subscriptions are billed every 365 days."
    },
    {
      icon: AlertTriangle,
      title: "No Partial Refunds",
      content: "We do not provide partial refunds for unused portions of your subscription period."
    }
  ];

  const handleCancelSubscription = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate cancellation process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRefundRequest = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate refund request
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Cancellation and Refunds
            </h1>
            <div className="w-20"></div>
          </div>

          {/* Last Updated */}
          <div className="text-center mb-8">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Policy Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="space-y-6">
                {sections.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                          <section.icon className="w-5 h-5 text-red-600 dark:text-red-400" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {section.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Manage Your Subscription
                  </h3>
                  
                  <div className="space-y-4">
                    <button
                      onClick={handleCancelSubscription}
                      disabled={isProcessing}
                      className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{isProcessing ? 'Processing...' : 'Cancel Subscription'}</span>
                    </button>

                    <button
                      onClick={handleRefundRequest}
                      disabled={isProcessing}
                      className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <DollarSign className="w-4 h-4" />
                      <span>{isProcessing ? 'Processing...' : 'Request Refund'}</span>
                    </button>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="mt-4 p-4 bg-green-100 dark:bg-green-900 border border-green-200 dark:border-green-800 rounded-lg">
                      <p className="text-green-700 dark:text-green-300">
                        Your request has been processed successfully!
                      </p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="mt-4 p-4 bg-red-100 dark:bg-red-900 border border-red-200 dark:border-red-800 rounded-lg">
                      <p className="text-red-700 dark:text-red-300">
                        Something went wrong. Please try again or contact support.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-gray-600 dark:text-gray-400">
              For immediate assistance with cancellation or refund requests, please contact us at:
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white mt-2">
              rashidalicse@gmail.com | +91 84331 19948
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CancellationAndRefunds;
