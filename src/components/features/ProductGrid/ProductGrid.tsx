import type { Product, Brand, Category } from "@/generated/prisma/client";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ProductGrid.module.scss";

type ProductWithRelations = Product & { brand: Brand; category: Category };

export function ProductGrid({ products }: { products: ProductWithRelations[] }) {
  return (
    <div className={styles.grid}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}