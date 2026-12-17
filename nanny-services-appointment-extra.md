

# ==========================================
# FILE: src/features/appointments/services/appointmentsService.ts
# ==========================================

import { ref, push, set } from 'firebase/database';

import { database } from '../../../services/firebase/firebase.js';

import type {
  Appointment,
  AppointmentFormData,
} from '../../../types/appointment.types';

interface CreateAppointmentParams {
  formData: AppointmentFormData;
  nannyId: string;
  nannyName: string;
  uid: string;
}

export const createAppointment = async ({
  formData,
  nannyId,
  nannyName,
  uid,
}: CreateAppointmentParams): Promise<Appointment> => {
  const appointmentsRef = ref(database, 'appointments');
  const newAppointmentRef = push(appointmentsRef);

  if (!newAppointmentRef.key) {
    throw new Error('Failed to generate appointment ID');
  }

  const appointment: Appointment = {
    ...formData,
    id: newAppointmentRef.key,
    nannyId,
    nannyName,
    uid,
    createdAt: Date.now(),
  };

  await set(newAppointmentRef, appointment);

  return appointment;
};


# ==========================================
# FILE: src/services/firebase/database.js
# ==========================================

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
