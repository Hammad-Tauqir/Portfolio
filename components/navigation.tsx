"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";

const items = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/projects" },
  { label: "About", href: "/#about" },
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
          hammad<span aria-hidden="true">/</span>
        </Link>
        <nav
          id="main-navigation"
          className={`nav-links${open ? " open" : ""}`}
          aria-label="Main navigation"
        >
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={
                pathname === item.href ||
                (item.href === "/projects" && pathname.startsWith("/projects/"))
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="btn btn-primary nav-cta"
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Start a project
          </Link>
        </nav>
        <button
          ref={menuRef}
          className="menu-toggle"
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
