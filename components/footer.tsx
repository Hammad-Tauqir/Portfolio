import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/config/site";
import { SocialLinks } from "./links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/projects">Projects</Link>
          <Link href="/#about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <SocialLinks />
        <span className="footer-end">
          {site.location}
          <a href="#top" aria-label="Back to top">
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </span>
      </div>
    </footer>
  );
}
