"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <nav className={styles.links} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.logoWrap}>
          <Logo />
        </div>

        <div className={styles.actions}>
          <a href="#contact" className={`btn btn-ghost btn-sm ${styles.talk}`}>
            Talk to Sales
          </a>
          <a href="#contact" className="btn btn-primary btn-sm">
            Start Demo
          </a>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className={styles.mobileLinks} aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              <span>{link.label}</span>
              <span className={styles.mobileIndex}>0{index + 1}</span>
            </a>
          ))}
        </nav>
        <div className={styles.mobileActions}>
          <a href="#contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
            Start Demo
          </a>
          <a href="#contact" className="btn btn-ghost" onClick={() => setMenuOpen(false)}>
            Talk to Sales
          </a>
        </div>
      </div>
    </header>
  );
}
