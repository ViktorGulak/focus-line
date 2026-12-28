import Link from "next/link";
import { Logo } from "../Logo/Logo";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>
            Фототехника и студийное оборудование для профессионалов и любителей.
          </p>
          <ul className={styles.contacts}>
            <li>+7 (495) 123-45-67</li>
            <li>hello@focus-line.ru</li>
            <li>г. Москва, ул. Тверская, 12</li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.title}>Навигация</h3>
          <ul className={styles.list}>
            <li><Link href="/">Главная</Link></li>
            <li><Link href="/about">О нас</Link></li>
            <li><Link href="/catalog">Каталог</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.title}>Покупателям</h3>
          <ul className={styles.list}>
            <li><Link href="/cart">Корзина</Link></li>
            <li><Link href="/orders">Мои заказы</Link></li>
            <li><Link href="/login">Вход</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span>© 2026 FocusLine. Все права защищены.</span>
          <span>Учебный проект</span>
        </div>
      </div>
    </footer>
  );
}