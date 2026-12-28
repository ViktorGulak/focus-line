import Link from "next/link";
import styles from "./Logo.module.scss";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="FocusLine — на главную">
      <span className={styles.mark}>FL</span>
      <span className={styles.text}>FocusLine</span>
    </Link>
  );
}