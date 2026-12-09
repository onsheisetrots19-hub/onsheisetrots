"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type MenuLink = { href: string; label: string };

export function MobileMenu({ links, untappd }: { links: MenuLink[]; untappd: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="mobile-menu" ref={menuRef}>
      <button
        aria-label={isOpen ? "Menu sluiten" : "Menu openen"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className={`mobile-menu__toggle${isOpen ? " is-open" : ""}`}
        onClick={() => setIsOpen((open) => !open)}
        ref={buttonRef}
        type="button"
      >
        <span aria-hidden="true" className="mobile-menu__icon"><i /><i /><i /></span>
      </button>
      <nav aria-label="Mobiele navigatie" className="mobile-menu__panel" hidden={!isOpen} id="mobile-navigation">
        {links.map((link) => (
          <Link href={link.href} key={link.href} onClick={closeMenu}>{link.label}</Link>
        ))}
        <a href={untappd} onClick={closeMenu} rel="noreferrer" target="_blank">Untappd <span>↗</span></a>
        <Link className="nav-cta" href="/contact" onClick={closeMenu}>Bestellen <span>↗</span></Link>
      </nav>
    </div>
  );
}
