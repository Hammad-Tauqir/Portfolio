"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/config/site";

const items = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label={`${site.name}, home`}
        >
          <span className="brandmark" aria-hidden="true">
            HT
          </span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <nav
          id="main-navigation"
          className={`links ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.href === "/contact" ? "nav-contact" : undefined}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
              {item.href === "/contact" && (
                <ArrowUpRight size={15} aria-hidden="true" />
              )}
            </Link>
          ))}
        </nav>
        <button
          ref={menuRef}
          className="menu"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
