import Image from "next/image";
import styles from "./page.module.css";
import { prisma } from "@/lib/prisma";

export default function Home() {

  return (
    <div>Товаров в БД:</div>
  );
}
