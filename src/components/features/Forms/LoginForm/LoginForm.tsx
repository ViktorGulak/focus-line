"use client";

import { useActionState, useEffect, useState } from "react";
import { loginAction, type ActionState } from "@/actions/auth";
import { Input } from "@/components/ui/Input/Input";
import styles from "./LoginForm.module.scss";

const initialState: ActionState | null = null;

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [remaining, setRemaining] = useState(0);
  const [captchaKey, setCaptchaKey] = useState(() => Date.now());

  // обратный отсчёт блокировки
  useEffect(() => {
    if (!state || state.ok || !state.blockedUntil) {
      setRemaining(0);
      return;
    }
    const target = new Date(state.blockedUntil).getTime();
    const tick = () => {
      const diff = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      setRemaining(diff);
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [state]);

  // новая капча при каждой неудаче
  useEffect(() => {
    if (state && !state.ok && state.captchaRequired) {
      setCaptchaKey(Date.now());
    }
  }, [state]);

  const errors = state && !state.ok ? state.fieldErrors : undefined;
  const captchaRequired = !!(state && !state.ok && state.captchaRequired);
  const blocked = remaining > 0;

  return (
    <form action={formAction} className={styles.form}>
      <Input id="login-login" name="login" label="Логин" autoComplete="username" error={errors?.login?.[0]} />
      <Input id="login-password" name="password" type="password" label="Пароль" autoComplete="current-password" error={errors?.password?.[0]} />

      {captchaRequired && (
        <div className={styles.captcha}>
          <img
            src={`/api/captcha?t=${captchaKey}`}
            alt="Код с картинки"
            width={140}
            height={48}
            className={styles.captchaImage}
          />
          <Input id="login-captcha" name="captcha" autoComplete="off" placeholder="Введите код с картинки" />
        </div>
      )}

      {state && !state.ok && state.error && (
        <p className={styles.formError}>
          {state.error}
          {blocked && ` Попробуйте через ${remaining} сек.`}
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={pending || blocked}>
        {pending ? "Вход…" : blocked ? `Подождите ${remaining} сек` : "Войти"}
      </button>
    </form>
  );
}