import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/helpers/session";
import { AuthTabs } from "@/components/features/AuthTabs/AuthTabs";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Вход и регистрация — FocusLine",
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/");
  return (
    <div className={styles.page}>
      <div className={styles.backdrop} />
      <div className={styles.card}>
        <AuthTabs/> 
      </div>
    </div>
  );
}