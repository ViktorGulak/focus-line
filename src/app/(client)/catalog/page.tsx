import type { Metadata } from "next";
import { productService } from "@/lib/services/product.service";
import { CatalogControls } from "@/components/features/CatalogControls/CatalogControls";
import { ProductGrid } from "@/components/features/ProductGrid/ProductGrid";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Каталог — FocusLine",
};

type SearchParams = Promise<{
  category?: string;
  brand?: string;
  q?: string;
}>;

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;

  const categoryId = sp.category ? Number(sp.category) : undefined;
  const brandId = sp.brand ? Number(sp.brand) : undefined;
  const q = sp.q?.trim() || undefined;

  const [{ categories, brands }, products] = await Promise.all([
    productService.getFilterOptions(),
    productService.findProducts({ categoryId, brandId, q }),
  ]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Каталог</h1>
        <p className={styles.subtitle}>
          Фотоаппараты, веб-камеры, освещение, фоны и штативы
        </p>
      </div>

      <CatalogControls
        categories={categories}
        brands={brands}
        initialCategory={categoryId ? String(categoryId) : "all"}
        initialBrand={brandId ? String(brandId) : "all"}
        initialQuery={q ?? ""}
      />

      <div className={styles.count}>
        Найдено товаров: <strong>{products.length}</strong>
      </div>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className={styles.empty}>
          Ничего не найдено. Попробуйте изменить фильтры или поиск.
        </div>
      )}
    </div>
  );
}