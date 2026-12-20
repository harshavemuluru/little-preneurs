"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";
import { EVENT } from "@/utils/event";

const LINKS = [
  { href: "/staff/verify", label: "Scan" },
  { href: "/staff/onboard", label: "Register" },
  { href: "/staff/admin", label: "Search" },
  { href: "/staff/guests", label: "Guests" },
];

export default function StaffHeader() {
  const pathname = usePathname();

  return (
    <header>
      <div className="app__bar">
        <div className="app__bar-in">
          <Link href="/staff/verify" className="app__brand">
            <img src={EVENT.logo.src} alt={EVENT.name} width={61} height={34} />
            <span className="eyebrow">Staff</span>
          </Link>
          <LogoutButton />
        </div>
      </div>
      <nav className="app__tabs" aria-label="Staff">
        <div className="app__tabs-in">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
