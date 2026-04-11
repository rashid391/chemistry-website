// Backend API for Razorpay Payment Verification
const Razorpay = require('razorpay');
const { doc, setDoc, getDoc } = require('firebase/firestore');
const { db } = require('../firebase');

// Initialize Razorpay with live credentials (from environment variables)
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_live_Sc81jOXJ24icHC',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'A6hT4z3EnRC4dbQqWbHAYCW3'
});

// Payment verification endpoint
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { paymentId, userId, plan } = req.body;

    if (!paymentId) {
      return res.status(400).json({ error: 'Payment ID is required' });
    }

    // Verify payment with Razorpay
    const payment = await razorpay.payments.fetch(paymentId);
    
    if (!payment) {
      return res.status(400).json({ error: 'Invalid payment ID' });
    }

    // Check if payment is successful
    if (payment.status !== 'captured') {
      return res.status(400).json({ error: 'Payment not successful' });
    }

    // Calculate expiry date
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + (plan === 'monthly' ? 1 : 12));

    // Update user's premium status in Firebase
    await setDoc(doc(db, "users", userId), {
      premium: true,
      subscriptionDate: new Date().toISOString(),
      expiryDate: expiryDate.toISOString(),
      paymentId: paymentId,
      plan: plan,
      autoRenewal: true,
      renewalDate: expiryDate.toISOString(),
      verified: true,
      paymentStatus: 'captured',
      amount: payment.amount,
      currency: payment.currency
    }, { merge: true });

    console.log(`Payment verified and premium status updated for user: ${userId}`);

    res.status(200).json({
      verified: true,
      paymentId: paymentId,
      premium: true,
      expiryDate: expiryDate.toISOString(),
      message: 'Payment verified successfully'
    });

  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ 
      error: 'Payment verification failed',
      details: error.message 
    });
  }
}
