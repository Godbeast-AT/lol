import type { Request, Response } from 'express';
import { adminAuth, adminDb } from '../lib/firebase-admin.ts';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, full_name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Create user in Firebase Auth
    const userRecord = await adminAuth.createUser({
      email,
      password,
      displayName: full_name,
    });

    // Create user in Firestore
    const user = {
      id: userRecord.uid,
      email: userRecord.email,
      full_name: full_name,
      role: 'user',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    await adminDb.collection('users').doc(userRecord.uid).set(user);

    // Generate custom token or just return user info
    // Client will usually sign in with the password to get an ID token
    res.status(201).json({ user });
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  // Login is typically handled on the client with Firebase SDK
  // This endpoint can be used to verify the token and return user data from Firestore
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ error: 'ID token is required' });
    }

    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const userId = decodedToken.uid;

    const userDoc = await adminDb.collection('users').doc(userId).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found in database' });
    }

    res.json({ user: userDoc.data(), token: idToken });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(401).json({ error: 'Invalid credentials' });
  }
};

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ error: 'ID token is required' });
    }

    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const userId = decodedToken.uid;

    let userDoc = await adminDb.collection('users').doc(userId).get();
    
    if (!userDoc.exists) {
      // Create user if it doesn't exist
      const user = {
        id: userId,
        email: decodedToken.email,
        full_name: decodedToken.name || 'Google User',
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      await adminDb.collection('users').doc(userId).set(user);
      userDoc = await adminDb.collection('users').doc(userId).get();
    }

    res.json({ user: userDoc.data(), token: idToken });
  } catch (error: any) {
    console.error('Google login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
