"use client";

import { Tabs } from "radix-ui";
import { LoginForm } from "../Forms/LoginForm/LoginForm";
import { RegisterForm } from "../Forms/RegisterForm/RegisterForm";
import styles from "./AuthTabs.module.scss";

export function AuthTabs() {
  return (
    <Tabs.Root defaultValue="login" className={styles.root}>
      <Tabs.List className={styles.list} aria-label="Вход или регистрация">
        <Tabs.Trigger value="login" className={styles.trigger}>
          Вход
        </Tabs.Trigger>
        <Tabs.Trigger value="register" className={styles.trigger}>
          Регистрация
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="login" className={styles.content}>
        <LoginForm />
      </Tabs.Content>
      <Tabs.Content value="register" className={styles.content}>
        <RegisterForm />
      </Tabs.Content>
    </Tabs.Root>
  );
}