import Link from "next/link";
import type { Product, Brand, Category } from "@/generated/prisma/client";
import styles from "./ProductCard.module.scss";
import { AddToCartButton } from "../AddToCartButton/AddToCartButton";

type Props = { product: Product & { brand: Brand; category: Category } };

export function ProductCard({ product }: Props) {
  return (
    <article className={styles.card}>
      <Link href={`/catalog/${product.id}`} className={styles.imageWrap}>
        {/* тут будет next/image, пока img для простоты */}
        <img
          src={product.image ?? "/uploads/placeholder.webp"}
          alt={product.name}
          className={styles.image}
        />
      </Link>
      <div className={styles.body}>
        <span className={styles.brand}>{product.brand.name}</span>
        <h3 className={styles.name}>
          <Link href={`/catalog/${product.id}`}>{product.shortName ?? product.name}</Link>
        </h3>
        <p className={styles.price}>{Number(product.price).toLocaleString("ru-RU")} ₽</p>
        <AddToCartButton productId={product.id} className={styles.button}/>
      </div>
    </article>
  );
}