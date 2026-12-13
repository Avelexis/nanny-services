import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  deleteUser,
} from 'firebase/auth';

import { auth } from './firebase';

export const registerUser = async (name, email, password) => {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  try {
    await updateProfile(credential.user, {
      displayName: name,
    });

    return mapFirebaseUser(credential.user);
  } catch (error) {
    await deleteUser(credential.user);
    throw error;
  }
};

export const loginUser = async (email, password) => {
  const credential = await signInWithEmailAndPassword(auth, email, password);

  return mapFirebaseUser(credential.user);
};

export const logoutUser = async () => {
  await signOut(auth);
};

export const deleteAuthUser = async (user) => {
  await deleteUser(user);
};

export const getCurrentUser = () => {
  const user = auth.currentUser;

  return user ? mapFirebaseUser(user) : null;
};

export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, (user) => {
    callback(user ? mapFirebaseUser(user) : null);
  });
};

const mapFirebaseUser = (user) => ({
  uid: user.uid,
  name: user.displayName ?? '',
  email: user.email ?? '',
  createdAt: user.metadata.creationTime
    ? new Date(user.metadata.creationTime).getTime()
    : Date.now(),
});

export const deleteCurrentAuthUser = async () => {
  const user = auth.currentUser;

  if (user) {
    await deleteUser(user);
  }
};
