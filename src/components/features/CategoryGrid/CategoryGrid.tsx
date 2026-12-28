import Link from "next/link";
import type { Category } from "@/generated/prisma/client";
import styles from "./CategoryGrid.module.scss";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Категории</h2>
        <div className={styles.grid}>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/catalog?category=${c.id}`}
              className={styles.card}
            >
              <span className={styles.name}>{c.name}</span>
              <span className={styles.arrow}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}