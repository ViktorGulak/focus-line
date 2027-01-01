import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productService } from "@/lib/services/product.service";
import { AddToCartButton } from "@/components/features/AddToCartButton/AddToCartButton";
import styles from "./page.module.scss";

type Params = Promise<{ id: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await productService.getById(Number(id));
  if (!product) return { title: "Товар не найден — FocusLine" };
  return {
    title: `${product.shortName ?? product.name} — FocusLine`,
    description: product.description ?? undefined,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isFinite(productId)) notFound();

  const product = await productService.getById(productId);
  if (!product) notFound();

  const price = Number(product.price).toLocaleString("ru-RU");

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
        <Link href="/catalog">Каталог</Link>
        <span aria-hidden> / </span>
        <Link href={`/catalog?category=${product.categoryId}`}>
          {product.category.name}
        </Link>
        <span aria-hidden> / </span>
        <span>{product.shortName ?? product.name}</span>
      </nav>

      <div className={styles.top}>
        <div className={styles.gallery}>
          <img
            src={product.image ?? "/uploads/placeholder.webp"}
            alt={product.name}
            className={styles.image}
          />
        </div>

        <div className={styles.info}>
          <div className={styles.meta}>
            <Link
              href={`/catalog?category=${product.categoryId}`}
              className={styles.category}
            >
              {product.category.name}
            </Link>
            <span className={styles.brand}>{product.brand.name}</span>
          </div>

          <h1 className={styles.title}>{product.name}</h1>
          {product.shortName && (
            <p className={styles.shortName}>{product.shortName}</p>
          )}

          {product.description && (
            <p className={styles.description}>{product.description}</p>
          )}

          <div className={styles.buyRow}>
            <span className={styles.price}>{price} ₽</span>
            <AddToCartButton productId={product.id} className={styles.button}/>
            <button type="button" className={styles.addButton}>
              В корзину
            </button>
          </div>
        </div>
      </div>

      {product.values.length > 0 && (
        <section className={styles.characteristics}>
          <h2 className={styles.sectionTitle}>Характеристики</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Характеристика</th>
                  <th>Значение</th>
                  <th>Ед. изм.</th>
                </tr>
              </thead>
              <tbody>
                {product.values.map((v) => (
                  <tr key={v.id}>
                    <td>{v.characteristic.name}</td>
                    <td>{v.value}</td>
                    <td>{v.characteristic.unit?.shortName ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}