"use client";

import { useTransition } from "react";
import { addToCartAction } from "@/actions/cart";

type Props = {
    productId: number;
    className?: string;
  };

export function AddToCartButton({ productId, className }: Props) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={() => {
        const fd = new FormData();
        fd.set("productId", String(productId));
        fd.set("quantity", "1");
        startTransition(() => {
          addToCartAction(fd);
        });
      }}
    >
      {pending ? "Добавление…" : "В корзину"}
    </button>
  );
}