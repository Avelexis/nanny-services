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
