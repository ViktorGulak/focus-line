"use client";

import { useActionState } from "react";
import { loginAction, type ActionState } from "@/actions/auth";
import { Input } from "@/components/ui/Input/Input";
import styles from "./LoginForm.module.scss";

const initialState: ActionState | null = null;

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  const errors = state && !state.ok ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className={styles.form}>
      <Input
        id="login-login"
        name="login"
        label="Логин"
        placeholder="Введите логин"
        autoComplete="username"
        error={errors?.login?.[0]}
      />
      <Input
        id="login-password"
        name="password"
        type="password"
        label="Пароль"
        placeholder="Введите пароль"
        autoComplete="current-password"
        error={errors?.password?.[0]}
      />

      {state && !state.ok && state.error && (
        <p className={styles.formError}>{state.error}</p>
      )}

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? "Вход…" : "Войти"}
      </button>
    </form>
  );
}