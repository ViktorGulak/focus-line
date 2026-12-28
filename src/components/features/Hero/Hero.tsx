import Link from "next/link";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Фототехника · Свет · Студия</p>
        <h1 className={styles.title}>
          Всё для съёмки — <br /> от камеры до фона
        </h1>
        <p className={styles.subtitle}>
          Подберём технику для профессионалов и любителей. Доставка по России,
          консультация по подбору комплекта.
        </p>
        <div className={styles.actions}>
          <Link href="/catalog" className={styles.primary}>
            Перейти в каталог
          </Link>
          <Link href="/about" className={styles.secondary}>
            О компании
          </Link>
        </div>
      </div>
    </section>
  );
}