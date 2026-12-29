import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "О нас — FocusLine",
  description: "FocusLine — магазин фототехники и студийного оборудования. Наша история, миссия и контакты.",
};

const facts = [
  { value: "10 лет", label: "на рынке фототехники" },
  { value: "5 000+", label: "довольных клиентов" },
  { value: "1 200+", label: "товаров в каталоге" },
  { value: "24 часа", label: "на обработку заказа" },
];

const schedule = [
  { day: "Понедельник — Пятница", hours: "10:00 — 20:00" },
  { day: "Суббота", hours: "11:00 — 18:00" },
  { day: "Воскресенье", hours: "выходной" },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>О компании</p>
          <h1 className={styles.title}>FocusLine</h1>
          <p className={styles.lead}>
            Фототехника, студийное оборудование и аксессуары для профессионалов
            и любителей. Помогаем выбрать, настроить и начать снимать.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.twoCols}>
            <div>
              <h2 className={styles.heading}>Наша история</h2>
              <p className={styles.text}>
                FocusLine появилась в 2016 году как небольшая мастерская по
                подбору фотоаппаратов для свадебных и репортажных
                фотографов. За десять лет мы выросли в полноценный магазин
                студийного оборудования: камеры, объективы, свет, фоны,
                штативы и всё, что нужно для съёмки.
              </p>
              <p className={styles.text}>
                Мы работаем напрямую с официальными дистрибьюторами и
                проверяем каждую единицу техники перед отправкой. Наши
                консультанты — практикующие фотографы, поэтому советуют не «по
                каталогу», а по реальным задачам.
              </p>
            </div>
            <div>
              <h2 className={styles.heading}>Наша миссия</h2>
              <p className={styles.text}>
                Сделать профессиональную съёмку доступной: чтобы у каждого —
                от студента до студии — был понятный путь к нужной технике,
                честные цены и поддержка на всех этапах.
              </p>
              <ul className={styles.list}>
                <li>Только официальная техника с гарантией</li>
                <li>Подбор комплекта под задачу и бюджет</li>
                <li>Доставка по России и самовывоз</li>
                <li>Помощь с настройкой и первые шаги</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.factsSection}>
        <div className={styles.inner}>
          <div className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label} className={styles.fact}>
                <span className={styles.factValue}>{f.value}</span>
                <span className={styles.factLabel}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.twoCols}>
            <div>
              <h2 className={styles.heading}>Контакты</h2>
              <ul className={styles.contacts}>
                <li>
                  <span className={styles.contactLabel}>Телефон</span>
                  <a href="tel:+74951234567">+7 (495) 123-45-67</a>
                </li>
                <li>
                  <span className={styles.contactLabel}>Email</span>
                  <a href="mailto:hello@focus-line.ru">hello@focus-line.ru</a>
                </li>
                <li>
                  <span className={styles.contactLabel}>Адрес</span>
                  <span>г. Москва, ул. Тверская, 12, офис 45</span>
                </li>
              </ul>
              <p className={styles.text}>
                Приходите в шоурум — покажем технику вживую и поможем
                собрать комплект. <Link href="/catalog" className={styles.link}>Смотреть каталог →</Link>
              </p>
            </div>
            <div>
              <h2 className={styles.heading}>График работы</h2>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>День</th>
                    <th>Часы</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.day}>
                      <td>{row.day}</td>
                      <td>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}