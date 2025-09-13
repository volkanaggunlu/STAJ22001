import { z } from 'zod';

export const SignupFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'İsminiz en az 2 karakter uzunluğunda olmalıdır.' })
    .trim(),
  surname: z
    .string()
    .min(2, { message: 'Soyisminiz en az 2 karakter uzunluğunda olmalıdır.' })
    .trim(),
  email: z.string().email({ message: 'Lütfen geçerli bir e-posta giriniz.' }).trim(),
  phone: z.string().min(10, { message: 'Lütfen geçerli bir telefon numarası giriniz.' }),
  password: z
    .string()
    .min(8, { message: 'En az 8 karakter uzunluğunda olmalı.' })
    .regex(/[a-zA-Z]/, { message: 'En az bir harf içermeli.' })
    .regex(/[0-9]/, { message: 'En az bir sayı içermeli.' })
    .regex(/[^a-zA-Z0-9]/, {
      message: 'En az bir özel karakter içermeli.',
    })
    .trim(),
  newsletter: z.enum(['on']).nullable()
});

export const LoginFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password field must not be empty.' }),
});

export type FormState =
  | {
    errors?: {
      name?: string[];
      surname?: string[];
      email?: string[];
      phone?: string[];
      password?: string[];
    };
    error?: string;
    message?: string;
  }
  | undefined;

export type SessionPayload = {
  userId: string | number;
  expiresAt: Date;
};
