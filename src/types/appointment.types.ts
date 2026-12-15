export interface AppointmentFormData {
  address: string;
  phone: string;
  childAge: string;
  time: string;
  email: string;
  parentName: string;
  comment: string;
}

export interface Appointment extends AppointmentFormData {
  id: string;
  nannyId: string;
  nannyName: string;
  uid: string;
  createdAt: number;
}
