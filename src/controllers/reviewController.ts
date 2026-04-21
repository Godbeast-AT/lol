import type { Request, Response } from 'express';
import { adminDb } from '../lib/firebase-admin.ts';

export const addReview = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { pdfId, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Check if user already reviewed this PDF
    const reviewsRef = adminDb.collection('reviews');
    const existingReviewSnapshot = await reviewsRef
      .where('user_id', '==', userId)
      .where('pdf_id', '==', pdfId)
      .get();

    if (!existingReviewSnapshot.empty) {
      // Update existing review
      const reviewDoc = existingReviewSnapshot.docs[0];
      await reviewDoc.ref.update({
        rating: Number(rating),
        comment,
        created_at: new Date().toISOString()
      });
      return res.json({ message: 'Review updated' });
    }

    // Create new review
    await reviewsRef.add({
      user_id: userId,
      pdf_id: pdfId,
      rating: Number(rating),
      comment,
      created_at: new Date().toISOString()
    });

    res.status(201).json({ message: 'Review added' });
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getReviewsByPDF = async (req: Request, res: Response) => {
  try {
    const { pdfId } = req.params;
    const reviewsSnapshot = await adminDb.collection('reviews')
      .where('pdf_id', '==', pdfId)
      .orderBy('created_at', 'desc')
      .get();
    
    const reviews = await Promise.all(reviewsSnapshot.docs.map(async (doc: any) => {
      const reviewData = doc.data();
      const userDoc = await adminDb.collection('users').doc(reviewData.user_id).get();
      const userData = userDoc.data();
      return {
        id: doc.id,
        ...reviewData,
        user_name: userData?.full_name || 'Unknown User',
        user_avatar: userData?.profile_picture_url || ''
      };
    }));

    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
