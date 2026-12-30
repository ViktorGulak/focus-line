"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Select } from "../../ui/Select/Select";
import { Search } from "lucide-react";
import type { Category, Brand } from "@/generated/prisma/client";
import styles from "./CatalogControls.module.scss";
import { Input } from "@/components/ui/Input/Input";

type Props = {
  categories: Category[];
  brands: Brand[];
  initialCategory: string;
  initialBrand: string;
  initialQuery: string;
};

export function CatalogControls({
  categories,
  brands,
  initialCategory,
  initialBrand,
  initialQuery,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [query, setQuery] = useState(initialQuery);

  const updateUrl = useCallback(
    (next: { category?: string; brand?: string; q?: string }) => {
      const params = new URLSearchParams();
      const c = next.category ?? category;
      const b = next.brand ?? brand;
      const q = next.q ?? query;

      if (c && c !== "all") params.set("category", c);
      if (b && b !== "all") params.set("brand", b);
      if (q && q.trim()) params.set("q", q.trim());

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [category, brand, query, pathname, router]
  );

  // debounce для поиска
  useEffect(() => {
    const t = setTimeout(() => {
      if (query !== initialQuery) {
        updateUrl({ q: query });
      }
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const onCategoryChange = (value: string) => {
    setCategory(value);
    updateUrl({ category: value });
  };

  const onBrandChange = (value: string) => {
    setBrand(value);
    updateUrl({ brand: value });
  };

  return (
    <div className={styles.controls}>
      <div className={styles.searchWrap}>
        <Search size={18} className={styles.searchIcon} aria-hidden />
        <Input
          type="search-catalog"
          className={styles.search}
          placeholder="Поиск по названию…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Поиск товаров"
          id="search"
        />
      </div>
      <div className={styles.filterWraper}>
      <Select
          value={category}
          onValueChange={onCategoryChange}
          options={[{ value: "all", label: "Все категории" }, ...categories.map(c => ({ value: String(c.id), label: c.name }))]}
          ariaLabel="Категория"
        />
        <Select
          value={brand}
          onValueChange={onBrandChange}
          options={[{ value: "all", label: "Все категории" }, ...brands.map(c => ({ value: String(c.id), label: c.name }))]}
          ariaLabel="Категория"
        />
      </div>
    </div>
  );
}