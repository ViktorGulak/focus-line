import Link from "next/link";
import {
  LogIn,
  LogOut,
  ShoppingCart,
  ClipboardList,
  UserStar
} from "lucide-react";
import { Logo } from "../Logo/Logo";
import { NavMenu } from "../NavMenu/NavMenu";
import { logoutAction } from "@/actions/auth";
import type { SessionPayload } from "@/lib/helpers/session";
import styles from "./Header.module.scss";

type Props = { user: SessionPayload | null };

export function Header({ user }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />
        <NavMenu />
        <div className={styles.actions}>
          {!user ? (
            <Link href="/login" className={styles.authButton}>
              <LogIn size={18} aria-hidden />
              <span>Войти</span>
            </Link>
          ) : (
            <>
              {user.role === "ADMIN" && (
                <Link href="/admin" className={styles.iconLink} title="Админ-панель">
                  <UserStar size={20} aria-hidden />
                  <span className={styles.visuallyHidden}>Админ-панель</span>
                </Link>
              )}
              <Link href="/cart" className={styles.iconLink} title="Корзина">
                <ShoppingCart size={20} aria-hidden />
                <span className={styles.visuallyHidden}>Корзина</span>
              </Link>
              <Link href="/orders" className={styles.iconLink} title="Мои заказы">
                <ClipboardList size={20} aria-hidden />
                <span className={styles.visuallyHidden}>Мои заказы</span>
              </Link>
              <form action={logoutAction}>
                <button type="submit" className={styles.iconLink} title="Выйти">
                  <LogOut size={20} aria-hidden />
                  <span className={styles.visuallyHidden}>Выйти</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </header>
  );
}