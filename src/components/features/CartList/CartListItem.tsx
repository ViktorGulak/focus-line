"use client";

import Link from "next/link";
import { useTransition } from "react";
import { Minus, Plus, X } from "lucide-react";
import { updateCartItemAction, removeCartItemAction } from "@/actions/cart";
import styles from "./CartList.module.scss";

type Item = {
  id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    shortName: string | null;
    price: number;
    image: string | null;
    brand: { name: string };
  };
};

export function CartListItem({ item }: { item: Item }) {
  const [pending, startTransition] = useTransition();
  const price = Number(item.product.price);
  const lineTotal = price * item.quantity;

  const changeQty = (next: number) => {
    const fd = new FormData();
    fd.set("cartItemId", String(item.id));
    fd.set("quantity", String(next));
    startTransition(() => {
      updateCartItemAction(fd);
    });
  };

  const remove = () => {
    const fd = new FormData();
    fd.set("cartItemId", String(item.id));
    startTransition(() => {
      void removeCartItemAction(fd);
    });
  };

  return (
    <li className={`${styles.item} ${pending ? styles.pending : ""}`}>
      <Link href={`/catalog/${item.product.id}`} className={styles.imageWrap}>
        <img
          src={item.product.image ?? "/uploads/placeholder.webp"}
          alt={item.product.name}
          className={styles.image}
        />
      </Link>

      <div className={styles.info}>
        <Link href={`/catalog/${item.product.id}`} className={styles.name}>
          {item.product.shortName ?? item.product.name}
        </Link>
        <span className={styles.brand}>{item.product.brand.name}</span>
        <span className={styles.unitPrice}>{price.toLocaleString("ru-RU")} ₽ / шт</span>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.qtyBtn}
          onClick={() => changeQty(item.quantity - 1)}
          disabled={pending}
          aria-label="Уменьшить количество"
        >
          <Minus size={16} />
        </button>
        <span className={styles.qty}>{item.quantity}</span>
        <button
          type="button"
          className={styles.qtyBtn}
          onClick={() => changeQty(item.quantity + 1)}
          disabled={pending}
          aria-label="Увеличить количество"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className={styles.lineTotal}>{lineTotal.toLocaleString("ru-RU")} ₽</div>

      <button
        type="button"
        className={styles.remove}
        onClick={remove}
        disabled={pending}
        aria-label="Удалить позицию"
      >
        <X size={18} />
      </button>
    </li>
  );
}