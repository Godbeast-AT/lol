import type { Request, Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { adminDb } from '../lib/firebase-admin.ts';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'placeholder_secret',
});

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { pdfId } = req.body;
    const userId = req.user?.id;

    // Fetch PDF price from Firestore
    const pdfDoc = await adminDb.collection('pdfs').doc(pdfId).get();
    if (!pdfDoc.exists) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    const pdf = pdfDoc.data() as any;
    const amount = Math.round(pdf.price * 100); // Amount in paise

    const options = {
      amount,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes: {
        pdfId,
        userId,
        pdfTitle: pdf.title
      }
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyPayment = async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, pdfId } = req.body;
    const userId = req.user?.id;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'placeholder_secret')
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      // Payment verified, record purchase in Firestore
      const pdfDoc = await adminDb.collection('pdfs').doc(pdfId).get();
      const amount = pdfDoc.data()?.price || 0;

      await adminDb.collection('purchases').add({
        user_id: userId,
        pdf_id: pdfId,
        amount: Number(amount),
        status: 'completed',
        razorpay_order_id,
        razorpay_payment_id,
        created_at: new Date().toISOString()
      });

      res.json({ success: true, message: 'Payment verified and purchase recorded' });
    } else {
      res.status(400).json({ error: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
