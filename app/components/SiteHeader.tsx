"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import styles from "./site-header.module.css";

type SiteHeaderProps = { variant?: "full" | "focused" };

const primaryLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
];

const companyItems = [
  { label: "About", href: "/about" },
  { label: "Leadership", href: "/about#leadership" },
  { label: "Advisors", href: "/about#advisors" },
  { label: "News", href: "/news" },
] as const;

function CompanyMenu({ mobile, onNavigate }: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const openedOnHover = useRef(false);
  const panelId = mobile ? "company-mobile-links" : "company-desktop-links";
  const close = useCallback(() => {
    openedOnHover.current = false;
    if (disclosure.current) disclosure.current.open = false;
  }, []);

  useEffect(() => {
    if (mobile) return;
    const dismiss = (event: PointerEvent) => {
      const menu = disclosure.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        close();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [close, mobile]);

  return (
    <details
      ref={disclosure}
      className={mobile ? styles.companyMobile : styles.companyDesktop}
      onPointerEnter={(event) => {
        if (!mobile && event.pointerType === "mouse" && !event.currentTarget.open) {
          openedOnHover.current = true;
          event.currentTarget.open = true;
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && openedOnHover.current && !event.currentTarget.contains(document.activeElement)) {
          close();
        }
      }}
      onBlur={(event) => {
        if (!mobile && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          close();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.stopPropagation();
          close();
          trigger.current?.focus();
        }
      }}
    >
      <summary
        ref={trigger}
        aria-controls={panelId}
        className={styles.companyTrigger}
        onClick={(event) => {
          // Clicking an already-hovered menu keeps it open for deliberate selection.
          if (event.detail > 0 && openedOnHover.current && disclosure.current?.open) {
            event.preventDefault();
          }
          openedOnHover.current = false;
        }}
      >
        Company
      </summary>
      <div id={panelId} className={styles.companyPanel}>
        <ul className={styles.companyLinks}>
          {companyItems.map(({ label, href }) => (
            <li key={label}>
              <Link href={href} onNavigate={() => {
                close();
                onNavigate?.();
              }}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export default function SiteHeader({ variant = "full" }: SiteHeaderProps) {
  const focused = variant === "focused";
  const mobileNavigationRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => mobileNavigationRef.current?.removeAttribute("open");

  return <header className={styles.header}>
    <Link className={styles.brand} href="/" aria-label="MergeVista home">
      <Image src="/brand/mergevista-primary-light.png" alt="MergeVista" width={675} height={212} priority />
      <small>M&amp;A Integration, Separation &amp; TSA Execution Platform</small>
    </Link>
    {!focused && <nav className={styles.links} aria-label="Primary navigation">
      {primaryLinks.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
      <CompanyMenu />
    </nav>}
    <div className={styles.actions}>
      {focused ? (
        <><Link className={styles.back} href="/">Back to homepage</Link><Link className={styles.contact} href="/contact">Contact</Link></>
      ) : <Link className={styles.demo} href="/book-a-demo">Book a demo</Link>}
    </div>
    {!focused && <details ref={mobileNavigationRef} className={styles.mobileNavigation}>
      <summary
        className={styles.menuButton}
        aria-label="Open navigation menu"
        aria-controls="mobile-navigation"
      ><span/><span/><span/></summary>
      <nav id="mobile-navigation" className={styles.mobileMenu} aria-label="Mobile navigation">
      {primaryLinks.map(({ label, href }) => <Link key={href} href={href} onNavigate={closeMenu}>{label}</Link>)}
      <CompanyMenu mobile onNavigate={closeMenu} />
      <Link className={styles.mobileDemo} href="/book-a-demo" onNavigate={closeMenu}>Book a demo</Link>
      </nav>
    </details>}
  </header>;
}
