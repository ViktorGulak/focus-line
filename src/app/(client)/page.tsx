import Link from "next/link";
import { prisma } from "@/lib/helpers/prisma";
import { Separator } from "radix-ui";
import { Hero } from "@/components/features/Hero/Hero";
import { CategoryGrid } from "@/components/features/CategoryGrid/CategoryGrid";
import { ProductGrid } from "@/components/features/ProductGrid/ProductGrid";
import { Features } from "@/components/features/Features/Features";

import styles from "./HomePage.module.scss";

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      take: 8,
      orderBy: { price: "desc" },
      include: { brand: true, category: true },
    }),
  ]);

  return (
    <>
      <Hero />
      <CategoryGrid categories={categories} />
      <Separator.Root className={styles.separator} />
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.header}>
            <h2 className={styles.title}>Популярное</h2>
            <Link href="/catalog" className={styles.link}>
              Весь каталог →
            </Link>
          </div>
          <ProductGrid products={featured} />
        </div>
      </section>
      <Separator.Root className={styles.separator} />
      <Features />
    </>
  );
}