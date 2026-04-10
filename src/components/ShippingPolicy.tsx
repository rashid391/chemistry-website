import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, Truck, Clock, AlertTriangle } from 'lucide-react';

interface ShippingPolicyProps {
  onBack: () => void;
}

const ShippingPolicy: React.FC<ShippingPolicyProps> = ({ onBack }) => {
  const sections = [
    {
      icon: Package,
      title: "Digital Product Delivery",
      content: "Our premium subscription is a digital product delivered electronically. No physical shipping is required."
    },
    {
      icon: Truck,
      title: "Instant Access",
      content: "Upon successful payment, you will receive immediate access to all premium features."
    },
    {
      icon: Clock,
      title: "Delivery Time",
      content: "Premium access is granted instantly after payment verification is complete."
    },
    {
      icon: AlertTriangle,
      title: "No Physical Shipping",
      content: "Since this is a digital service, we do not ship physical products or handle returns."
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
              Shipping Policy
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
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-green-600 dark:text-green-400" />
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

          {/* Additional Policy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Digital Service Terms
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                <strong>Instant Delivery:</strong> All premium features are available immediately upon successful payment.
              </p>
              <p>
                <strong>No Returns:</strong> Since this is a digital service, traditional return policies do not apply.
              </p>
              <p>
                <strong>Access Guarantee:</strong> We ensure immediate access to all premium features upon payment verification.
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
              For questions about our delivery policy, please contact us at:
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

export default ShippingPolicy;
