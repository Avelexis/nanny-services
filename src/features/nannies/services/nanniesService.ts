import { ref, get, query, orderByKey, limitToFirst } from 'firebase/database';

import { database } from '../../../services/firebase/firebase.js';

import type { Nanny } from '../../../types/nanny.types';

// Отримати обмежену кількість нянь для сторінки Nannies
export const getNannies = async (limit = 3): Promise<Nanny[]> => {
  const nanniesRef = ref(database, 'nannies');

  const nanniesQuery = query(nanniesRef, orderByKey(), limitToFirst(limit));

  const snapshot = await get(nanniesQuery);

  if (!snapshot.exists()) {
    return [];
  }

  const data = snapshot.val();

  return Object.entries(data).map(([id, nanny]) => ({
    id,
    ...(nanny as Omit<Nanny, 'id'>),
  }));
};

// Отримати всіх нянь для сторінки Favorites
export const getAllNannies = async (): Promise<Nanny[]> => {
  const nanniesRef = ref(database, 'nannies');

  const snapshot = await get(nanniesRef);

  if (!snapshot.exists()) {
    return [];
  }

  const data = snapshot.val();

  return Object.entries(data).map(([id, nanny]) => ({
    id,
    ...(nanny as Omit<Nanny, 'id'>),
  }));
};
