import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Shield, Users, CreditCard, AlertTriangle } from 'lucide-react';

interface TermsAndConditionsProps {
  onBack: () => void;
}

const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({ onBack }) => {
  const sections = [
    {
      icon: FileText,
      title: "1. Acceptance of Terms",
      content: "By accessing and using the Interactive Periodic Table application, you accept and agree to be bound by the terms and provision of this agreement."
    },
    {
      icon: Users,
      title: "2. User Accounts",
      content: "You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account or password."
    },
    {
      icon: Shield,
      title: "3. Privacy Policy",
      content: "Your use of the Application is also governed by our Privacy Policy. Please review our Privacy Policy, which also governs the Application and informs users of our data collection practices."
    },
    {
      icon: CreditCard,
      title: "4. Premium Subscription",
      content: "Premium features require a paid subscription. Subscription fees are charged in advance on a monthly or yearly basis. All subscriptions are auto-renewable unless cancelled."
    },
    {
      icon: AlertTriangle,
      title: "5. Prohibited Uses",
      content: "You may not use the Application for any illegal or unauthorized purpose. You may not use the Application to harass, abuse, or harm another person."
    }
  ];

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
              Terms and Conditions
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
          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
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

          {/* Additional Terms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Additional Terms
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                <strong>Intellectual Property:</strong> The Application and its original content, features and functionality are and will remain the exclusive property of the Chemistry App.
              </p>
              <p>
                <strong>Links to Other Web Sites:</strong> Our Service may contain links to third-party web sites or services that are not owned or controlled by Chemistry App.
              </p>
              <p>
                <strong>Termination:</strong> We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>
              <p>
                <strong>Governing Law:</strong> These Terms shall be interpreted and governed by the laws of India without regard to its conflict of law provisions.
              </p>
              <p>
                <strong>Changes to These Terms:</strong> We reserve the right, at our sole discretion, to modify or replace these Terms at any time.
              </p>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-gray-600 dark:text-gray-400">
              If you have any questions about these Terms and Conditions, please contact us at:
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

export default TermsAndConditions;
