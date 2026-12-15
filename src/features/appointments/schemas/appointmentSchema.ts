import * as yup from 'yup';

export const appointmentSchema = yup.object({
  address: yup.string().trim().required('Address is required'),

  phone: yup.string().trim().required('Phone number is required'),

  childAge: yup.string().trim().required("Child's age is required"),

  time: yup.string().required('Time is required'),

  email: yup
    .string()
    .trim()
    .email('Enter a valid email address')
    .required('Email is required'),

  parentName: yup.string().trim().required("Parent's name is required"),

  comment: yup.string().trim().required('Comment is required'),
});
