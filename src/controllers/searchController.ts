import type { Request, Response } from 'express';
import { adminDb } from '../lib/firebase-admin.ts';

export const searchPDFs = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.json([]);
    }

    const searchLower = String(q).toLowerCase();
    const pdfsSnapshot = await adminDb.collection('pdfs').get();
    
    const pdfs = pdfsSnapshot.docs
      .map((doc: any) => ({ id: doc.id, ...doc.data() }))
      .filter((pdf: any) => 
        pdf.title.toLowerCase().includes(searchLower) || 
        pdf.description?.toLowerCase().includes(searchLower) ||
        pdf.category?.toLowerCase().includes(searchLower)
      )
      .slice(0, 20);

    const pdfsWithDetails = await Promise.all(pdfs.map(async (pdf: any) => {
      const sellerDoc = await adminDb.collection('users').doc(pdf.seller_id).get();
      const sellerData = sellerDoc.data();
      
      const reviewsSnapshot = await adminDb.collection('reviews').where('pdf_id', '==', pdf.id).get();
      const reviews = reviewsSnapshot.docs.map((doc: any) => doc.data());
      const rating = reviews.length > 0 
        ? reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / reviews.length 
        : 0;

      return {
        ...pdf,
        seller_name: sellerData?.full_name || 'Unknown Seller',
        seller_avatar: sellerData?.profile_picture_url || '',
        rating
      };
    }));

    res.json(pdfsWithDetails);
  } catch (error) {
    console.error('Error searching PDFs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
