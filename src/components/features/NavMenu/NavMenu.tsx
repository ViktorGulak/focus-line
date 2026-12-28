import { NavLink } from "./NavLink";
import styles from "./NavMenu.module.scss";

export function NavMenu() {
  return (
    <nav className={styles.nav} aria-label="Основная навигация">
      <NavLink href="/">Главная</NavLink>
      <NavLink href="/about">О нас</NavLink>
      <NavLink href="/catalog">Каталог</NavLink>
    </nav>
  );
}