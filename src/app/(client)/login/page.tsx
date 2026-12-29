import type { Metadata } from "next";
import { AuthTabs } from "@/components/features/AuthTabs/AuthTabs";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Вход и регистрация — FocusLine",
};

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <div className={styles.backdrop} />
      <div className={styles.card}>
        <AuthTabs/> 
      </div>
    </div>
  );
}