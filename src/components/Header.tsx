"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";

const navLinks: { label: string; href: string; highlight?: boolean }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "AEPS", href: "/aeps" },
  { label: "Quick Recharge Trade", href: "/quick-recharge-trade", highlight: true },
  { label: "Blog", href: "/blogs" },
];

const policyLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Chargeback & Refund Policy", href: "/chargeback-refund-policy" },
  { label: "Business Profile & Module", href: "/business-profile" },
  { label: "Company Profile", href: "/company-profile" },
  { label: "Risk Management", href: "/risk-management" },
  { label: "Agreements", href: "/agreements" },
  { label: "Grievance", href: "/grievance" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--gray-200)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
            fontWeight: 700,
            fontSize: 24,
            color: "var(--navy)",
          }}
        >
          <Image src="/logo-full.png" alt="QuickZaps" width={200} height={62} style={{ height: 48, width: "auto" }} priority />
        </Link>

        {/* Desktop Nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                textDecoration: "none",
                color: link.highlight ? "var(--primary)" : "var(--gray-600)",
                fontWeight: link.highlight ? 700 : 500,
                fontSize: 15,
                transition: "color 0.2s",
                ...(link.highlight
                  ? {
                      background: "var(--primary-light)",
                      padding: "6px 14px",
                      borderRadius: 20,
                      border: "1px solid var(--primary)",
                    }
                  : {}),
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = link.highlight ? "var(--primary)" : "var(--gray-600)")
              }
            >
              {link.label}
            </Link>
          ))}

          {/* Policies Dropdown */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setPolicyOpen(true)}
            onMouseLeave={() => setPolicyOpen(false)}
          >
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                background: "none",
                border: "none",
                color: "var(--gray-600)",
                fontWeight: 500,
                fontSize: 15,
                cursor: "pointer",
                padding: 0,
              }}
            >
              Policies
              <ChevronDown
                size={16}
                style={{
                  transition: "transform 0.2s",
                  transform: policyOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>
            {policyOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  marginTop: 8,
                  background: "white",
                  borderRadius: 12,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                  border: "1px solid var(--gray-200)",
                  minWidth: 260,
                  padding: "8px 0",
                  zIndex: 50,
                }}
              >
                {policyLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      display: "block",
                      padding: "10px 20px",
                      textDecoration: "none",
                      color: "var(--gray-600)",
                      fontSize: 14,
                      fontWeight: 500,
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--primary-light)";
                      e.currentTarget.style.color = "var(--primary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--gray-600)";
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="https://app.quickzaps.net"
            target="_blank"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              textDecoration: "none",
              color: "var(--gray-600)",
              fontWeight: 500,
              fontSize: 15,
            }}
          >
            Login <ExternalLink size={14} />
          </Link>

          <Link href="/contact-us" className="btn-primary" style={{ padding: "10px 24px", fontSize: 14 }}>
            Get Started
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--gray-700)",
          }}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          className="mobile-nav"
          style={{
            padding: "16px 24px 24px",
            borderTop: "1px solid var(--gray-200)",
            background: "white",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                textDecoration: "none",
                color: "var(--gray-700)",
                fontWeight: 500,
                fontSize: 16,
                borderBottom: "1px solid var(--gray-100)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <details style={{ borderBottom: "1px solid var(--gray-100)" }}>
            <summary
              style={{
                padding: "12px 0",
                color: "var(--gray-700)",
                fontWeight: 500,
                fontSize: 16,
                cursor: "pointer",
                listStyle: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              Policies <ChevronDown size={16} />
            </summary>
            <div style={{ paddingLeft: 16, paddingBottom: 8 }}>
              {policyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: "block",
                    padding: "8px 0",
                    textDecoration: "none",
                    color: "var(--gray-500)",
                    fontSize: 14,
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            <Link
              href="https://app.quickzaps.net"
              target="_blank"
              className="btn-secondary"
              style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 14 }}
            >
              Login
            </Link>
            <Link
              href="/contact-us"
              className="btn-primary"
              onClick={() => setMobileOpen(false)}
              style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 14 }}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}

      <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
