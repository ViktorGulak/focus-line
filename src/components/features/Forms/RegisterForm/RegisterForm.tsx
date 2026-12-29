"use client";

import { useActionState } from "react";
import { registerAction, type ActionState } from "@/actions/auth";
import { Input } from "@/components/ui/Input/Input";
import styles from "./RegisterForm.module.scss";

const initialState: ActionState | null = null;

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, initialState);
  const errors = state && !state.ok ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.grid}>
        <Input id="reg-lastName" name="lastName" label="Фамилия" error={errors?.lastName?.[0]} />
        <Input id="reg-firstName" name="firstName" label="Имя" error={errors?.firstName?.[0]} />
        <Input id="reg-middleName" name="middleName" label="Отчество" error={errors?.middleName?.[0]} />
        <Input id="reg-phone" name="phone" label="Телефон" placeholder="+7 (___) ___-__-__" error={errors?.phone?.[0]} />
        <Input id="reg-email" name="email" type="email" label="Email (необязательно)" error={errors?.email?.[0]} />
        <Input id="reg-login" name="login" label="Логин" autoComplete="username" error={errors?.login?.[0]} />
        <Input id="reg-password" name="password" type="password" label="Пароль" autoComplete="new-password" error={errors?.password?.[0]} />
        <Input id="reg-confirm" name="confirmPassword" type="password" label="Повторите пароль" autoComplete="new-password" error={errors?.confirmPassword?.[0]} />
      </div>

      {state && !state.ok && state.error && (
        <p className={styles.formError}>{state.error}</p>
      )}

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? "Регистрация…" : "Зарегистрироваться"}
      </button>
    </form>
  );
}