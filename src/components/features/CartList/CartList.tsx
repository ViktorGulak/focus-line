import { CartListItem } from "./CartListItem";
import styles from "./CartList.module.scss";

type Item = {
  id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    shortName: string | null;
    price: unknown; // Decimal
    image: string | null;
    brand: { name: string };
  };
};

export function CartList({ items }: { items: Item[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <CartListItem key={item.id} item={item} />
      ))}
    </ul>
  );
}