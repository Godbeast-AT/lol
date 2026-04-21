import type { Request, Response } from 'express';
import { adminDb } from '../lib/firebase-admin.ts';

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const userDoc = await adminDb.collection('users').doc(userId).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(userDoc.data());
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { full_name, bio, profile_picture_url } = req.body;

    const updateData: any = {
      updated_at: new Date().toISOString()
    };
    if (full_name) updateData.full_name = full_name;
    if (bio) updateData.bio = bio;
    if (profile_picture_url) updateData.profile_picture_url = profile_picture_url;

    await adminDb.collection('users').doc(userId).update(updateData);
    const updatedDoc = await adminDb.collection('users').doc(userId).get();

    res.json(updatedDoc.data());
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userDoc = await adminDb.collection('users').doc(id).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const userData = userDoc.data() as any;
    delete userData.email; // Don't expose email of other users

    res.json(userData);
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserPurchases = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const purchasesSnapshot = await adminDb.collection('purchases')
      .where('user_id', '==', id)
      .orderBy('created_at', 'desc')
      .get();
    
    const purchases = await Promise.all(purchasesSnapshot.docs.map(async (doc: any) => {
      const purchaseData = doc.data();
      const pdfDoc = await adminDb.collection('pdfs').doc(purchaseData.pdf_id).get();
      const pdfData = pdfDoc.data();
      return {
        id: doc.id,
        ...purchaseData,
        title: pdfData?.title || 'Unknown PDF',
        thumbnail_url: pdfData?.thumbnail_url || ''
      };
    }));

    res.json(purchases);
  } catch (error) {
    console.error('Error fetching user purchases:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserSales = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    // This is more complex in Firestore without denormalization
    // We'll fetch all PDFs by this seller and then their purchases
    const sellerPDFsSnapshot = await adminDb.collection('pdfs').where('seller_id', '==', id).get();
    const pdfIds = sellerPDFsSnapshot.docs.map((doc: any) => doc.id);

    if (pdfIds.length === 0) {
      return res.json([]);
    }

    // Firestore 'in' query limit is 10, but we'll simplify for now
    const salesSnapshot = await adminDb.collection('purchases')
      .where('pdf_id', 'in', pdfIds.slice(0, 10))
      .orderBy('created_at', 'desc')
      .get();

    const sales = salesSnapshot.docs.map((doc: any) => {
      const saleData = doc.data();
      const pdfDoc = sellerPDFsSnapshot.docs.find((d: any) => d.id === saleData.pdf_id);
      const pdfData = pdfDoc?.data();
      return {
        id: doc.id,
        ...saleData,
        title: pdfData?.title || 'Unknown PDF',
        thumbnail_url: pdfData?.thumbnail_url || ''
      };
    });

    res.json(sales);
  } catch (error) {
    console.error('Error fetching user sales:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addFavorite = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { pdfId } = req.params;

    await adminDb.collection('users').doc(userId).collection('favorites').doc(pdfId).set({
      created_at: new Date().toISOString()
    });

    res.json({ message: 'Added to favorites' });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const removeFavorite = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { pdfId } = req.params;

    await adminDb.collection('users').doc(userId).collection('favorites').doc(pdfId).delete();

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFavorites = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const favoritesSnapshot = await adminDb.collection('users').doc(userId).collection('favorites').get();
    const pdfIds = favoritesSnapshot.docs.map((doc: any) => doc.id);

    if (pdfIds.length === 0) {
      return res.json([]);
    }

    const pdfsSnapshot = await adminDb.collection('pdfs').where('__name__', 'in', pdfIds.slice(0, 10)).get();
    const pdfs = pdfsSnapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));

    res.json(pdfs);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
