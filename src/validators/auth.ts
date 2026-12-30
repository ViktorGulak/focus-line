import { z } from "zod";

const passwordSchema = z
  .string()
  .min(9, "Пароль должен содержать минимум 9 символов")
  .regex(/[A-Za-zА-Яа-я]/, "Пароль должен содержать буквы")
  .regex(/\d/, "Пароль должен содержать цифры")
  .regex(/[^A-Za-zА-Яа-я\d]/, "Пароль должен содержать спецсимвол");

export const loginSchema = z.object({
  login: z.string().min(3, "Логин слишком короткий").max(30),
  password: z.string().min(1, "Введите пароль"),
  captcha: z.string().optional()
});

export const registerSchema = z
  .object({
    lastName: z.string().min(1, "Введите фамилию").max(100),
    firstName: z.string().min(1, "Введите имя").max(100),
    middleName: z.string().min(1, "Введите отчество").max(100),
    phone: z
      .string()
      .min(5, "Введите телефон")
      .regex(/^[\d\s+\-()]+$/, "Некорректный телефон"),
    email: z
      .string()
      .email("Некорректный email")
      .optional()
      .or(z.literal("")),
    login: z
      .string()
      .min(3, "Логин минимум 3 символа")
      .max(30)
      .regex(/^[A-Za-z0-9_]+$/, "Логин: латиница, цифры, _"),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;