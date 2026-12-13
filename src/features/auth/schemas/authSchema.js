import * as yup from 'yup';

export const registerSchema = yup.object({
  name: yup.string().trim().required("Ім'я обов'язкове"),

  email: yup
    .string()
    .trim()
    .email('Введіть коректну електронну адресу')
    .required("Email обов'язковий"),

  password: yup
    .string()
    .min(6, 'Пароль повинен містити мінімум 6 символів')
    .required("Пароль обов'язковий"),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email('Введіть коректну електронну адресу')
    .required("Email обов'язковий"),

  password: yup.string().required("Пароль обов'язковий"),
});
