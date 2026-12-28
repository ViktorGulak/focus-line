import styles from "./Features.module.scss";

const items = [
  { title: "Доставка по России", text: "Курьером и самовывозом" },
  { title: "Гарантия 12 месяцев", text: "Официальный импорт" },
  { title: "Подбор комплекта", text: "Консультация по телефону" },
  { title: "Оплата удобно", text: "Картой, наличными, переводом" },
];

export function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {items.map((i) => (
          <div key={i.title} className={styles.item}>
            <h3 className={styles.title}>{i.title}</h3>
            <p className={styles.text}>{i.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}