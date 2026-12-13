import {
  registerUser,
  loginUser,
  logoutUser,
  deleteCurrentAuthUser,
} from '../../../services/firebase/auth';

import {
  createUserProfile,
  getUserProfile,
} from '../../../services/firebase/database';

export const registerWithProfile = async (name, email, password) => {
  const user = await registerUser(name, email, password);

  try {
    await createUserProfile(user);

    return user;
  } catch (error) {
    try {
      await deleteCurrentAuthUser();
    } catch (rollbackError) {
      console.error('Failed to rollback Firebase Auth account:', rollbackError);
    }

    throw error;
  }
};

export const loginWithProfile = async (email, password) => {
  const user = await loginUser(email, password);

  try {
    const profile = await getUserProfile(user.uid);

    if (!profile) {
      throw new Error('User profile not found in Realtime Database');
    }

    return {
      uid: profile.uid,
      name: profile.name,
      email: profile.email,
      createdAt: profile.createdAt,
    };
  } catch (error) {
    await logoutUser();

    throw error;
  }
};

export const logout = async () => {
  await logoutUser();
};
