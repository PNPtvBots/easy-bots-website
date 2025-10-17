
'use server';

import { initializeAdminApp } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';

// This function should be called from server-side code (e.g., API routes)
const getAdminDb = async () => {
  const { db } = await initializeAdminApp();
  if (!db) {
    throw new Error('Failed to initialize Firebase Admin');
  }
  return db;
};

export const saveTransaction = async (data: any) => {
  const db = await getAdminDb();
  const { userId, ...transactionData } = data;

  if (!userId || userId === 'anonymous') {
    // Do not save transaction for anonymous users, just return.
    return;
  }

  try {
    const transactionsCollection = db.collection('users').doc(userId).collection('transactions');
    const docRef = await transactionsCollection.add({
      ...transactionData,
      userId, // ensure userId is part of the document data
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
    return docRef.id;
  } catch (e) {
    throw new Error('Could not save transaction to Firestore.');
  }
};

export const updateTransactionStatus = async (orderId: string, status: string, userId?: string) => {
  const db = await getAdminDb();
  try {
    if (userId && userId !== 'anonymous') {
      // If we have a userId, the query is much more efficient
      const transactionsCollection = db.collection('users').doc(userId).collection('transactions');
      const querySnapshot = await transactionsCollection.where('orderId', '==', orderId).limit(1).get();

      if (!querySnapshot.empty) {
        const transactionDoc = querySnapshot.docs[0];
        await transactionDoc.ref.update({
          status,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return;
      }
    }

    // Fallback for cases where userId might not be in the metadata (e.g., older transactions)
    // This is inefficient and should be avoided if possible.
    const usersSnapshot = await db.collection('users').get();

    for (const userDoc of usersSnapshot.docs) {
      const transactionsCollection = db.collection('users').doc(userDoc.id).collection('transactions');
      const querySnapshot = await transactionsCollection.where('orderId', '==', orderId).limit(1).get();

      if (!querySnapshot.empty) {
        const transactionDoc = querySnapshot.docs[0];
        await transactionDoc.ref.update({
          status,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return; // Stop after finding and updating
      }
    }

  } catch (e) {
    // We don't throw here to avoid webhook retry loops if the doc doesn't exist.
  }
};
