import { ref, get, set, remove } from 'firebase/database';

import { database } from '../../../services/firebase/firebase.js';

const getFavoritesRef = (uid: string) => {
  return ref(database, `users/${uid}/favorites`);
};

// Отримати ID усіх обраних нянь
export const getFavorites = async (uid: string): Promise<string[]> => {
  const snapshot = await get(getFavoritesRef(uid));

  if (!snapshot.exists()) {
    return [];
  }

  return Object.keys(snapshot.val());
};

// Додати няню до обраного
export const addFavorite = async (
  uid: string,
  nannyId: string,
): Promise<void> => {
  const favoriteRef = ref(database, `users/${uid}/favorites/${nannyId}`);

  await set(favoriteRef, true);
};

// Видалити няню з обраного
export const removeFavorite = async (
  uid: string,
  nannyId: string,
): Promise<void> => {
  const favoriteRef = ref(database, `users/${uid}/favorites/${nannyId}`);

  await remove(favoriteRef);
};
