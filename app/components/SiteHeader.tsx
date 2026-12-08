"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import styles from "./site-header.module.css";

type SiteHeaderProps = { variant?: "full" | "focused" };

const primaryLinks: { label: string; href: string; items?: [string, string][] }[] = [
  { label: "Platform", href: "/platform", items: [
    ["Overview", "/platform"],
    ["Migration & TSA Exit", "/capabilities/migration-tsa-exit"],
    ["Day 1 Readiness", "/capabilities/day-1-readiness"],
    ["Transaction Control", "/capabilities/transaction-control"],
    ["Transaction Baseline", "/capabilities/transaction-baseline"],
  ] },
  { label: "Solutions", href: "/solutions", items: [
    ["Overview", "/solutions"],
    ["Divestitures & Separations", "/solutions/divestitures-separations"],
    ["Acquisitions & Integrations", "/solutions/acquisitions-integrations"],
    ["Day 1 Readiness for Carve-Outs", "/solutions/day-1-readiness"],
    ["Post-Close Migration & TSA Exit", "/solutions/tsa-management-exit"],
  ] },
  { label: "Workstreams", href: "/functional-workstreams" },
  { label: "Services", href: "/services", items: [
    ["Overview", "/services"],
    ["Transaction Launch", "/services#transaction-launch"],
    ["Execution Support", "/services#execution-support"],
    ["Managed Technology Transition", "/services#managed-transition"],
    ["Specialist Advisory", "/services#specialist-advisory"],
  ] },
  { label: "AI Capabilities", href: "/ai-capabilities", items: [
    ["Overview", "/ai-capabilities"],
    ["Contract & Commercial Intelligence", "/ai-capabilities/contract-commercial-intelligence"],
    ["TSA Extraction & Service Mapping", "/ai-capabilities/tsa-extraction-service-mapping"],
    ["Inventory Reconciliation & Exception Detection", "/ai-capabilities/inventory-reconciliation-exceptions"],
    ["Human-Governed AI", "/ai-capabilities/human-governed-ai"],
  ] },
  { label: "Use Cases", href: "/use-cases", items: [
    ["Overview", "/use-cases"],
    ["Seller & Transaction Readiness", "/use-cases/seller-transaction-readiness"],
    ["First-Time & Occasional Acquirers", "/use-cases/first-time-occasional-acquirers"],
    ["Enterprise Acquisitions & Integrations", "/use-cases/enterprise-acquisitions-integrations"],
    ["Carve-Outs, Separation & TSA Exit", "/use-cases/carve-outs-separation-tsa-exit"],
    ["Serial Acquirers", "/use-cases/serial-acquirers"],
    ["Private Equity & Portfolio Operations", "/use-cases/private-equity-portfolio-operations"],
    ["Consulting & Delivery Partners", "/use-cases/consulting-delivery-partners"],
    ["Specialist & Boutique M&A Firms", "/use-cases/specialist-boutique-ma-firms"],
  ] },
];

const companyItems: [string, string][] = [
  ["About", "/about"],
  ["Leadership", "/about#leadership"],
  ["News", "/news"],
];

function HeaderDropdown({ label, href, items, mobile, onNavigate }: {
  label: string;
  href: string;
  items: [string, string][];
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const close = () => disclosure.current?.removeAttribute("open");
  const afterNavigation = () => {
    close();
    onNavigate?.();
  };
  return (
    <div className={styles.dropdownGroup} onBlur={(event) => {
      // Touch browsers can blur the toggle before dispatching a link tap.
      if (!mobile && !event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && disclosure.current?.open) {
        event.preventDefault();
        event.stopPropagation();
        close();
        disclosure.current.querySelector("summary")?.focus();
      }
    }}>
      <Link href={href} onNavigate={afterNavigation}>{label}</Link>
      <details ref={disclosure} className={styles.dropdown}>
        <summary aria-label={`${label} links`}>
          <ChevronDown aria-hidden="true" size={14} strokeWidth={2} />
        </summary>
        <ul className={mobile ? styles.mobileDropdownList : styles.dropdownList}>
          {items.map(([name, destination]) => (
            <li key={destination}>
              <Link href={destination} onNavigate={afterNavigation}>{name}</Link>
            </li>
          ))}
        </ul>
      </details>
    </div>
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
      {primaryLinks.map(({ label, href, items }) => items
        ? <HeaderDropdown key={href} label={label} href={href} items={items} />
        : <Link key={href} href={href}>{label}</Link>)}
      <Link href="/pricing">Pricing</Link><Link href="/insights">Insights</Link>
      <HeaderDropdown label="Company" href="/about" items={companyItems} />
      <Link className={styles.guidedTrial} href="/guided-trial">Guided Trial</Link>
    </nav>}
    <div className={styles.actions}>{focused && <Link className={styles.back} href="/">Back to homepage</Link>}<Link className={styles.contact} href="/contact">Contact</Link>{!focused && <Link className={styles.demo} href="/book-a-demo">Book a demo</Link>}</div>
    {!focused && <details ref={mobileNavigationRef} className={styles.mobileNavigation}>
      <summary
        className={styles.menuButton}
        aria-label="Open navigation menu"
        aria-controls="mobile-navigation"
      ><span/><span/><span/></summary>
      <nav id="mobile-navigation" className={styles.mobileMenu} aria-label="Mobile navigation">
      {primaryLinks.map(({ label, href, items }) => items
        ? <HeaderDropdown key={href} label={label} href={href} items={items} mobile onNavigate={closeMenu} />
        : <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
      <Link href="/pricing" onClick={closeMenu}>Pricing</Link>
      <Link href="/insights" onClick={closeMenu}>Insights</Link>
      <HeaderDropdown label="Company" href="/about" items={companyItems} mobile onNavigate={closeMenu} />
      <Link href="/guided-trial" onClick={closeMenu}>Guided Trial</Link>
      <Link href="/contact" onClick={closeMenu}>Contact</Link>
      <Link className={styles.mobileDemo} href="/book-a-demo" onClick={closeMenu}>Book a demo <span>→</span></Link>
      </nav>
    </details>}
  </header>;
}
