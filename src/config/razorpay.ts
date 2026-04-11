// Razorpay Live Configuration
export const RAZORPAY_CONFIG = {
  // Live Key ID
  keyId: 'rzp_live_Sc81jOXJ24icHC',
  
  // Live Secret Key (for backend only)
  secretKey: 'A6hT4z3EnRC4dbQqWbHAYCW3',
  
  // Payment Configuration
  currency: 'INR',
  company: {
    name: 'Chemistry App',
    description: 'Interactive Periodic Table Premium Subscription'
  },
  
  // Payment Amounts (in paise)
  amounts: {
    monthly: 4900,  // ₹49
    yearly: 3900,   // ₹39
    renewal: {
      monthly: 4900,
      yearly: 3900
    }
  },
  
  // Backend Configuration
  backend: {
    verifyUrl: '/api/verify-payment',
    webhookUrl: '/api/razorpay-webhook'
  },
  
  // Environment
  isProduction: true,
  isTest: false
};

export default RAZORPAY_CONFIG;
