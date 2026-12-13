import { ref, get, set, update } from 'firebase/database';

import { database } from './firebase';

export const createUserProfile = async (user) => {
  const userRef = ref(database, `users/${user.uid}`);

  const userData = {
    ...user,
    favorites: {},
  };

  await set(userRef, userData);
};

export const getUserProfile = async (uid) => {
  const userRef = ref(database, `users/${uid}`);

  const snapshot = await get(userRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.val();
};

export const updateUserProfile = async (uid, updates) => {
  const userRef = ref(database, `users/${uid}`);

  await update(userRef, updates);
};
