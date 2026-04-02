"use client";
import Link from "next/link";
import style from "./ActiveLink.module.css";
import { usePathname } from "next/navigation";

interface ActiveLinkProps {
  path: string;
  text: string;
}

export default function ActiveLink({ path, text }: ActiveLinkProps) {
  const pathName = usePathname();
  const isActive = pathName === path;
  return (
    <Link
      href={path}
      className={`${style.link} ${isActive && style["active-link"]}`}
    >
      {text}
    </Link>
  );
}
