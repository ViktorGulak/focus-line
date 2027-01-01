import { redirect } from "next/navigation";
import { getSession } from "@/lib/helpers/session";
import { cartService } from "@/lib/services/cart.service";
import { CartList } from "@/components/features/CartList/CartList";
import styles from "./page.module.scss";

export default async function CartPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const cart = await cartService.getCart(session.clientId);
  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Корзина</h1>

      {cart.items.length === 0 ? (
        <p className={styles.empty}>Корзина пуста.</p>
      ) : (
        <>
          <CartList items={cart.items} />
          <div className={styles.summary}>
            <span>Итого:</span>
            <strong>{total.toLocaleString("ru-RU")} ₽</strong>
          </div>
          {/* сюда позже добавим выбор типа заказа и кнопку Оформить */}
        </>
      )}
    </div>
  );
}