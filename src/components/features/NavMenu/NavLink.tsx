"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./NavMenu.module.scss";

type Props = {
  href: string;
  children: React.ReactNode;
};

export function NavLink({ href, children }: Props) {
  const pathname = usePathname();
  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`${styles.link} ${isActive ? styles.active : ""}`}
    >
      {children}
    </Link>
  );
}