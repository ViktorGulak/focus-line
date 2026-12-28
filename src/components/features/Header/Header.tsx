import Link from "next/link";
import { Logo } from "../Logo/Logo";
import { NavMenu } from "../NavMenu/NavMenu";
import styles from "./Header.module.scss";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />
        <NavMenu />
        <div className={styles.actions}>
          <Link href="/login" className={styles.authLink}>
            Войти
          </Link>         
        </div>
      </div>
    </header>
  );
}