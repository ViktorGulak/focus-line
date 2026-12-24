import Image from "next/image";
import styles from "./page.module.css";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const count = await prisma.product.count();
  return (
    <div>Товаров в БД: {count}</div>
  );
}
