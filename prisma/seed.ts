import { PrismaClient, Role, OrderStatus } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Очистка (сначала зависимые)
  await prisma.characteristicValue.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.account.deleteMany();
  await prisma.client.deleteMany();
  await prisma.characteristic.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.unit.deleteMany();
  await prisma.orderType.deleteMany();
  await prisma.address.deleteMany();
  await prisma.street.deleteMany();
  await prisma.locality.deleteMany();
  await prisma.localityType.deleteMany();
  await prisma.loginAttempt.deleteMany();

  // ── Справочники ──
  const [cityType, villageType] = await Promise.all([
    prisma.localityType.create({ data: { name: "Город" } }),
    prisma.localityType.create({ data: { name: "Село" } }),
  ]);

  const [moscow, spb, tver] = await Promise.all([
    prisma.locality.create({ data: { name: "Москва", localityTypeId: cityType.id } }),
    prisma.locality.create({ data: { name: "Санкт-Петербург", localityTypeId: cityType.id } }),
    prisma.locality.create({ data: { name: "Тверь", localityTypeId: cityType.id } }),
  ]);

  const streets = await Promise.all([
    prisma.street.create({ data: { name: "ул. Тверская", localityId: moscow.id } }),
    prisma.street.create({ data: { name: "Ленинский проспект", localityId: moscow.id } }),
    prisma.street.create({ data: { name: "Невский проспект", localityId: spb.id } }),
    prisma.street.create({ data: { name: "ул. Советская", localityId: tver.id } }),
  ]);

  const addresses = await Promise.all([
    prisma.address.create({ data: { houseNumber: "12", apartment: "45", streetId: streets[0].id } }),
    prisma.address.create({ data: { houseNumber: "7", apartment: "101", streetId: streets[1].id } }),
    prisma.address.create({ data: { houseNumber: "25", apartment: "3", streetId: streets[2].id } }),
    prisma.address.create({ data: { houseNumber: "8", apartment: null, streetId: streets[3].id } }),
    prisma.address.create({ data: { houseNumber: "15", apartment: "60", streetId: streets[0].id } }),
  ]);

  const [deliveryType, pickupType] = await Promise.all([
    prisma.orderType.create({ data: { name: "Доставка" } }),
    prisma.orderType.create({ data: { name: "Самовывоз" } }),
  ]);

  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Фотоаппараты" } }),
    prisma.category.create({ data: { name: "Веб-камеры" } }),
    prisma.category.create({ data: { name: "Освещение" } }),
    prisma.category.create({ data: { name: "Фоны" } }),
    prisma.category.create({ data: { name: "Штативы" } }),
  ]);

  const brands = await Promise.all([
    prisma.brand.create({ data: { name: "Canon" } }),
    prisma.brand.create({ data: { name: "Nikon" } }),
    prisma.brand.create({ data: { name: "Sony" } }),
    prisma.brand.create({ data: { name: "Logitech" } }),
    prisma.brand.create({ data: { name: "Godox" } }),
    prisma.brand.create({ data: { name: "Manfrotto" } }),
    prisma.brand.create({ data: { name: "Lastolite" } }),
  ]);

  const units = await Promise.all([
    prisma.unit.create({ data: { name: "Штука", shortName: "шт" } }),
    prisma.unit.create({ data: { name: "Мегапиксель", shortName: "Мп" } }),
    prisma.unit.create({ data: { name: "Миллиметр", shortName: "мм" } }),
    prisma.unit.create({ data: { name: "Ватт", shortName: "Вт" } }),
    prisma.unit.create({ data: { name: "Грамм", shortName: "г" } }),
    prisma.unit.create({ data: { name: "Сантиметр", shortName: "см" } }),
  ]);
  const unitByShort = Object.fromEntries(units.map((u) => [u.shortName, u]));

  // Характеристики по категориям
  const charDefs: { category: string; name: string; unit?: string }[] = [
    { category: "Фотоаппараты", name: "Разрешение матрицы", unit: "Мп" },
    { category: "Фотоаппараты", name: "Тип матрицы" },
    { category: "Фотоаппараты", name: "Диапазон ISO" },
    { category: "Фотоаппараты", name: "Вес", unit: "г" },
    { category: "Фотоаппараты", name: "Макс. серия кадров" },
    { category: "Веб-камеры", name: "Разрешение", unit: "Мп" },
    { category: "Веб-камеры", name: "Частота кадров" },
    { category: "Веб-камеры", name: "Интерфейс" },
    { category: "Веб-камеры", name: "Встроенный микрофон" },
    { category: "Веб-камеры", name: "Крепление" },
    { category: "Освещение", name: "Мощность", unit: "Вт" },
    { category: "Освещение", name: "Тип лампы" },
    { category: "Освещение", name: "Цветовая температура" },
    { category: "Освещение", name: "Регулировка яркости" },
    { category: "Освещение", name: "Вес", unit: "г" },
    { category: "Фоны", name: "Материал" },
    { category: "Фоны", name: "Ширина", unit: "см" },
    { category: "Фоны", name: "Высота", unit: "см" },
    { category: "Фоны", name: "Цвет" },
    { category: "Фоны", name: "Вес", unit: "г" },
    { category: "Штативы", name: "Макс. высота", unit: "см" },
    { category: "Штативы", name: "Мин. высота", unit: "см" },
    { category: "Штативы", name: "Макс. нагрузка" },
    { category: "Штативы", name: "Материал" },
    { category: "Штативы", name: "Вес", unit: "г" },
  ];

  const categoryByName = Object.fromEntries(categories.map((c) => [c.name, c]));
  const charByKey: Record<string, { id: number; categoryId: number }> = {};
  for (const def of charDefs) {
    const cat = categoryByName[def.category];
    const ch = await prisma.characteristic.create({
      data: {
        name: def.name,
        categoryId: cat.id,
        unitId: def.unit ? unitByShort[def.unit].id : null,
      },
    });
    charByKey[`${def.category}::${def.name}`] = { id: ch.id, categoryId: cat.id };
  }

  // ── Товары ──
  const brandByName = Object.fromEntries(brands.map((b) => [b.name, b]));
  type ProductSeed = {
    name: string; shortName: string; description: string; price: number;
    category: string; brand: string; image?: string | null;
    values: Record<string, string>;
  };

  const productSeeds: ProductSeed[] = [
    // Фотоаппараты
    {
      name: "Canon EOS R6 Mark II Body", shortName: "Canon R6 II", description: "Полнокадровая беззеркальная камера для профессионалов.",
      price: 249990, category: "Фотоаппараты", brand: "Canon",
      image: "/uploads/Canon_R6_II.webp",
      values: { "Разрешение матрицы": "24", "Тип матрицы": "CMOS", "Диапазон ISO": "100-102400", "Вес": "680", "Макс. серия кадров": "12 кадр/с" },
    },
    {
      name: "Nikon Z6 II Body", shortName: "Nikon Z6 II", description: "Беззеркальная камера с отличной детализацией и автофокусом.",
      price: 189990, category: "Фотоаппараты", brand: "Nikon",
      image: "/uploads/Nikon_Z6_II.webp",
      values: { "Разрешение матрицы": "24", "Тип матрицы": "CMOS", "Диапазон ISO": "100-51200", "Вес": "705", "Макс. серия кадров": "14 кадр/с" },
    },
    {
      name: "Sony Alpha A7 IV Body", shortName: "Sony A7 IV", description: "Гибридная камера с высоким разрешением и 4K-видео.",
      price: 279990, category: "Фотоаппараты", brand: "Sony",
      image: "/uploads/Sony_A7_IV.webp",
      values: { "Разрешение матрицы": "33", "Тип матрицы": "Exmor R CMOS", "Диапазон ISO": "100-51200", "Вес": "658", "Макс. серия кадров": "10 кадр/с" },
    },
    {
      name: "Canon EOS 250D Kit", shortName: "Canon 250D", description: "Лёгкая зеркальная камера для начинающих.",
      price: 64990, category: "Фотоаппараты", brand: "Canon",
      image: "/uploads/Canon_250D.webp",
      values: { "Разрешение матрицы": "24", "Тип матрицы": "CMOS", "Диапазон ISO": "100-25600", "Вес": "449", "Макс. серия кадров": "5 кадр/с" },
    },
    // Веб-камеры
    {
      name: "Logitech C920 HD Pro", shortName: "Logitech C920", description: "Веб-камера Full HD для стримов и конференций.",
      price: 8990, category: "Веб-камеры", brand: "Logitech",
      image: "/uploads/Logitech_C920.webp",
      values: { "Разрешение": "1080p", "Частота кадров": "30 кадр/с", "Интерфейс": "USB-A", "Встроенный микрофон": "Есть", "Крепление": "Клипса" },
    },
    {
      name: "Logitech Brio 4K Ultra HD", shortName: "Logitech Brio", description: "Профессиональная 4K веб-камера с HDR.",
      price: 17990, category: "Веб-камеры", brand: "Logitech",
      image: "/uploads/Logitech_Brio.webp",
      values: { "Разрешение": "4K", "Частота кадров": "60 кадр/с", "Интерфейс": "USB-C", "Встроенный микрофон": "Есть", "Крепление": "Клипса" },
    },
    {
      name: "Sony FDR-X3000R", shortName: "Sony X3000", description: "Экшн-веб-камера с оптической стабилизацией.",
      price: 24990, category: "Веб-камеры", brand: "Sony",
      image: "/uploads/Sony_X3000.webp",
      values: { "Разрешение": "4K", "Частота кадров": "30 кадр/с", "Интерфейс": "Micro-USB", "Встроенный микрофон": "Есть", "Крепление": "Резьба" },
    },
    // Освещение
    {
      name: "Godox SL-60W", shortName: "Godox SL-60W", description: "Студийный светодиодный светильник 60 Вт.",
      price: 12990, category: "Освещение", brand: "Godox",
      image: "/uploads/Godox_SL-60W.webp",
      values: { "Мощность": "60", "Тип лампы": "LED", "Цветовая температура": "5600K", "Регулировка яркости": "Есть", "Вес": "1300" },
    },
    {
      name: "Godox AD200 Pro", shortName: "Godox AD200", description: "Портативная вспышка для студии и пленэра.",
      price: 24990, category: "Освещение", brand: "Godox",
      image: "/uploads/Godox_AD200.webp",
      values: { "Мощность": "200", "Тип лампы": "Импульсная", "Цветовая температура": "5600K", "Регулировка яркости": "Есть", "Вес": "800" },
    },
    {
      name: "Godox LEDP260C Bi-Color", shortName: "Godox LEDP260C", description: "Панельный биколорный светильник.",
      price: 15990, category: "Освещение", brand: "Godox",
      image: "/uploads/Godox_LEDP260C.webp",
      values: { "Мощность": "30", "Тип лампы": "LED", "Цветовая температура": "3300-5600K", "Регулировка яркости": "Есть", "Вес": "900" },
    },
    // Фоны
    {
      name: "Lastolite Hilite 6x7", shortName: "Lastolite Hilite", description: "Складной световой фон для портретов.",
      price: 49990, category: "Фоны", brand: "Lastolite",
      image: "/uploads/Lastolite_Hilite.webp",
      values: { "Материал": "Ткань", "Ширина": "180", "Высота": "210", "Цвет": "Белый", "Вес": "2500" },
    },
    {
      name: "Lastolite Chroma Key Green", shortName: "Хромакей", description: "Зелёный хромакей для видеосъёмки.",
      price: 12990, category: "Фоны", brand: "Lastolite",
      image: "/uploads/Хромакей.webp",
      values: { "Материал": "Ткань", "Ширина": "180", "Высота": "280", "Цвет": "Зелёный", "Вес": "1200" },
    },
    {
      name: "Lastolite Background Paper", shortName: "Бумажный фон", description: "Рулон бумажного фона.",
      price: 4990, category: "Фоны", brand: "Lastolite",
      image: "/uploads/Бумажный_фон.webp",
      values: { "Материал": "Бумага", "Ширина": "107", "Высота": "1000", "Цвет": "Серый", "Вес": "1500" },
    },
    // Штативы
    {
      name: "Manfrotto MT055XPRO3", shortName: "Manfrotto 055", description: "Профессиональный алюминиевый штатив.",
      price: 29990, category: "Штативы", brand: "Manfrotto",
      image: "/uploads/Manfrotto_055.webp",
      values: { "Макс. высота": "170", "Мин. высота": "40", "Макс. нагрузка": "9 кг", "Материал": "Алюминий", "Вес": "2500" },
    },
    {
      name: "Manfrotto Befree Advanced", shortName: "Manfrotto Befree", description: "Компактный штатив для путешествий.",
      price: 18990, category: "Штативы", brand: "Manfrotto",
      image: "/uploads/Manfrotto_Befree.webp",
      values: { "Макс. высота": "150", "Мин. высота": "40", "Макс. нагрузка": "9 кг", "Материал": "Алюминий", "Вес": "1450" },
    },
    {
      name: "Manfrotto 290 Xtra", shortName: "Manfrotto 290", description: "Надёжный штатив для полупрофессиональной съёмки.",
      price: 15990, category: "Штативы", brand: "Manfrotto",
      image: "/uploads/Manfrotto_290.webp",
      values: { "Макс. высота": "165", "Мин. высота": "40", "Макс. нагрузка": "5 кг", "Материал": "Алюминий", "Вес": "2300" },
    },
  ];

  const products = [];
  for (const ps of productSeeds) {
    const cat = categoryByName[ps.category];
    const brand = brandByName[ps.brand];
    const product = await prisma.product.create({
      data: {
        name: ps.name,
        shortName: ps.shortName,
        description: ps.description,
        price: ps.price,
        image: ps.image ?? null,
        categoryId: cat.id,
        brandId: brand.id,
      },
    });
    products.push(product);

    for (const [charName, value] of Object.entries(ps.values)) {
      const ch = charByKey[`${ps.category}::${charName}`];
      if (!ch) throw new Error(`Characteristic not found: ${ps.category}::${charName}`);
      await prisma.characteristicValue.create({
        data: { value, productId: product.id, characteristicId: ch.id },
      });
    }
  }

  // Клиенты + аккаунты + корзины 
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const clientsData = [
    { lastName: "Иванов", firstName: "Иван", middleName: "Иванович", login: "admin", role: Role.ADMIN, phone: "+7 900 000-00-01", email: "admin@focus-line.ru" },
    { lastName: "Петров", firstName: "Пётр", middleName: "Петрович", login: "user1", role: Role.USER, phone: "+7 900 000-00-02", email: "user1@focus-line.ru" },
    { lastName: "Сидоров", firstName: "Сидор", middleName: "Сидорович", login: "user2", role: Role.USER, phone: "+7 900 000-00-03", email: "user2@focus-line.ru" },
    { lastName: "Кузнецова", firstName: "Анна", middleName: "Сергеевна", login: "user3", role: Role.USER, phone: "+7 900 000-00-04", email: "user3@focus-line.ru" },
    { lastName: "Смирнов", firstName: "Алексей", middleName: "Викторович", login: "user4", role: Role.USER, phone: "+7 900 000-00-05", email: "user4@focus-line.ru" },
    { lastName: "Попова", firstName: "Мария", middleName: "Андреевна", login: "user5", role: Role.USER, phone: "+7 900 000-00-06", email: "user5@focus-line.ru" },
    { lastName: "Васильев", firstName: "Дмитрий", middleName: "Олегович", login: "user6", role: Role.USER, phone: "+7 900 000-00-07", email: "user6@focus-line.ru" },
    { lastName: "Морозова", firstName: "Елена", middleName: "Игоревна", login: "user7", role: Role.USER, phone: "+7 900 000-00-08", email: "user7@focus-line.ru" },
    { lastName: "Новиков", firstName: "Сергей", middleName: "Павлович", login: "user8", role: Role.USER, phone: "+7 900 000-00-09", email: "user8@focus-line.ru" },
    { lastName: "Фёдорова", firstName: "Ольга", middleName: "Николаевна", login: "user9", role: Role.USER, phone: "+7 900 000-00-10", email: "user9@focus-line.ru" },
  ];

  const clients = [];
  const carts = [];
  for (const cd of clientsData) {
    const client = await prisma.client.create({
      data: { lastName: cd.lastName, firstName: cd.firstName, middleName: cd.middleName },
    });
    const account = await prisma.account.create({
      data: {
        login: cd.login, password: passwordHash, role: cd.role,
        phone: cd.phone, email: cd.email, clientId: client.id,
      },
    });
    const cart = await prisma.cart.create({ data: { clientId: client.id } });
    clients.push({ client, account, cart });
    carts.push(cart);
  }

  // Корзины (у клиентов 6–10, без заказов) 
  const cartSeeds = [
    { clientIdx: 5, items: [{ productIdx: 0, qty: 1 }, { productIdx: 7, qty: 2 }] },
    { clientIdx: 6, items: [{ productIdx: 4, qty: 1 }] },
    { clientIdx: 7, items: [{ productIdx: 13, qty: 1 }, { productIdx: 14, qty: 1 }] },
    { clientIdx: 8, items: [{ productIdx: 9, qty: 1 }, { productIdx: 11, qty: 1 }] },
    { clientIdx: 9, items: [{ productIdx: 2, qty: 1 }] },
  ];
  for (const cs of cartSeeds) {
    const cart = carts[cs.clientIdx];
    for (const item of cs.items) {
      await prisma.cartItem.create({
        data: { cartId: cart.id, productId: products[item.productIdx].id, quantity: item.qty },
      });
    }
  }
  // у первого (admin) и у user1 (idx 1) корзины пустые, у них будут заказы

  // Заказы (у клиентов 0–4)
  const now = new Date();
  const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000);

  const orderSeeds = [
    { clientIdx: 0, status: OrderStatus.PAID, type: "Доставка", date: daysAgo(30), addressIdx: 0, items: [{ productIdx: 0, qty: 1 }] },
    { clientIdx: 1, status: OrderStatus.DELIVERED, type: "Доставка", date: daysAgo(20), addressIdx: 1, items: [{ productIdx: 4, qty: 2 }, { productIdx: 7, qty: 1 }] },
    { clientIdx: 2, status: OrderStatus.NEW, type: "Самовывоз", date: daysAgo(10), addressIdx: null, items: [{ productIdx: 1, qty: 1 }, { productIdx: 5, qty: 1 }] },
    { clientIdx: 3, status: OrderStatus.CANCELLED, type: "Доставка", date: daysAgo(5), addressIdx: 2, items: [{ productIdx: 9, qty: 1 }] },
    { clientIdx: 4, status: OrderStatus.DELIVERED, type: "Доставка", date: daysAgo(2), addressIdx: 3, items: [{ productIdx: 13, qty: 1 }, { productIdx: 10, qty: 2 }, { productIdx: 11, qty: 1 }] },
  ];

  for (const os of orderSeeds) {
    const order = await prisma.order.create({
      data: {
        createdAt: os.date,
        status: os.status,
        orderTypeId: os.type === "Доставка" ? deliveryType.id : pickupType.id,
        clientId: clients[os.clientIdx].client.id,
      },
    });
    for (const it of os.items) {
      const prod = products[it.productIdx];
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: prod.id,
          quantity: it.qty,
          pricePerUnit: prod.price,
        },
      });
    }
    if (os.type === "Доставка" && os.addressIdx !== null) {
      await prisma.delivery.create({
        data: {
          deliveryDate: daysAgo(Math.max(0, Math.floor((now.getTime() - os.date.getTime()) / 86400000) - 2)),
          orderId: order.id,
          addressId: addresses[os.addressIdx].id,
        },
      });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });