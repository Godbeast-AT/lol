import type { Request, Response } from 'express';
import { adminDb } from '../lib/firebase-admin.ts';

export const getAllPDFs = async (req: Request, res: Response) => {
  try {
    const { category, minRating, maxPrice, search } = req.query;
    
    let pdfsRef: any = adminDb.collection('pdfs');

    if (category && category !== 'All') {
      pdfsRef = pdfsRef.where('category', '==', category);
    }

    if (maxPrice) {
      pdfsRef = pdfsRef.where('price', '<=', Number(maxPrice));
    }

    const snapshot = await pdfsRef.get();
    let pdfs = snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));

    // Client-side filtering for search and rating (Firestore has limitations on complex queries)
    if (search) {
      const searchLower = String(search).toLowerCase();
      pdfs = pdfs.filter((pdf: any) => 
        pdf.title.toLowerCase().includes(searchLower) || 
        pdf.description?.toLowerCase().includes(searchLower)
      );
    }

    // Fetch seller info and reviews for each PDF (in a real app, denormalize or use a better strategy)
    const pdfsWithDetails = await Promise.all(pdfs.map(async (pdf: any) => {
      const sellerDoc = await adminDb.collection('users').doc(pdf.seller_id).get();
      const sellerData = sellerDoc.data();
      
      const reviewsSnapshot = await adminDb.collection('reviews').where('pdf_id', '==', pdf.id).get();
      const reviews = reviewsSnapshot.docs.map((doc: any) => doc.data());
      const rating = reviews.length > 0 
        ? reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / reviews.length 
        : 0;
      
      const purchasesSnapshot = await adminDb.collection('purchases').where('pdf_id', '==', pdf.id).get();
      const download_count = purchasesSnapshot.size;

      return {
        ...pdf,
        seller_name: sellerData?.full_name || 'Unknown Seller',
        seller_avatar: sellerData?.profile_picture_url || '',
        rating,
        download_count
      };
    }));

    let finalPDFs = pdfsWithDetails;
    if (minRating) {
      finalPDFs = finalPDFs.filter((pdf: any) => pdf.rating >= Number(minRating));
    }

    res.json(finalPDFs);
  } catch (error) {
    console.error('Error fetching PDFs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getPDFById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const pdfDoc = await adminDb.collection('pdfs').doc(id).get();

    if (!pdfDoc.exists) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    const pdf = { id: pdfDoc.id, ...pdfDoc.data() as any };
    
    const sellerDoc = await adminDb.collection('users').doc(pdf.seller_id).get();
    const sellerData = sellerDoc.data();
    pdf.seller_name = sellerData?.full_name || 'Unknown Seller';
    pdf.seller_avatar = sellerData?.profile_picture_url || '';

    const reviewsSnapshot = await adminDb.collection('reviews').where('pdf_id', '==', id).get();
    const reviews = await Promise.all(reviewsSnapshot.docs.map(async (doc: any) => {
      const reviewData = doc.data();
      const userDoc = await adminDb.collection('users').doc(reviewData.user_id).get();
      const userData = userDoc.data();
      return {
        ...reviewData,
        user_name: userData?.full_name || 'Unknown User',
        user_avatar: userData?.profile_picture_url || ''
      };
    }));
    pdf.reviews = reviews;

    const rating = reviews.length > 0 
      ? reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / reviews.length 
      : 0;
    pdf.rating = rating;

    const purchasesSnapshot = await adminDb.collection('purchases').where('pdf_id', '==', id).get();
    pdf.download_count = purchasesSnapshot.size;

    res.json(pdf);
  } catch (error) {
    console.error('Error fetching PDF by ID:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const uploadPDF = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { title, description, price, category } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'PDF file is required' });
    }

    const pdfData = {
      seller_id: userId,
      title,
      description,
      price: Number(price),
      file_url: `/uploads/${file.filename}`,
      category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const docRef = await adminDb.collection('pdfs').add(pdfData);
    const savedPDF = await docRef.get();

    res.status(201).json({ id: savedPDF.id, ...savedPDF.data() });
  } catch (error) {
    console.error('Error uploading PDF:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
