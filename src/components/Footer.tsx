import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)", color: "white" }}>
      {/* CTA Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, var(--primary-dark), var(--primary) 70%)",
          padding: "56px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em" }}>
            Join Thousands Already Earning with QuickZaps
          </h2>
          <p style={{ fontSize: 16, opacity: 0.9, marginBottom: 24 }}>
            Turn your shop into a one-stop digital service center
          </p>
          <Link
            href="/contact-us"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 32px",
              background: "white",
              color: "var(--primary-dark)",
              borderRadius: 50,
              fontWeight: 600,
              fontSize: 16,
              textDecoration: "none",
              transition: "transform 0.2s",
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* Footer Content */}
      <div className="container" style={{ padding: "64px 24px 32px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 22,
                color: "white",
                marginBottom: 16,
              }}
            >
              <Image src="/logo-icon.png" alt="QuickZaps" width={32} height={32} style={{ height: 28, width: "auto" }} />
              QuickZaps
            </Link>
            <p style={{ color: "rgba(255,255,255,0.62)", fontSize: 14, lineHeight: 1.8 }}>
              Empowering local shops and entrepreneurs with essential digital financial services.
            </p>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.62)", fontSize: 14 }}>
                <Mail size={14} /> info@quickzaps.in
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.62)", fontSize: 14 }}>
                <Phone size={14} /> +91 979-995-1484
              </span>
              <span style={{ display: "flex", alignItems: "start", gap: 8, color: "rgba(255,255,255,0.62)", fontSize: 14 }}>
                <MapPin size={14} style={{ flexShrink: 0, marginTop: 2 }} /> C/O Ruchi Jain, Soni Market Ke Piche, Udasar, Bikaner, Rajasthan - 334022
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 1,
                color: "rgba(255,255,255,0.85)",
                marginBottom: 20,
              }}
            >
              Quick Links
            </h4>
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about-us" },
              { label: "Services", href: "/services" },
              { label: "AEPS", href: "/aeps" },
              { label: "mATM", href: "/matm" },
              { label: "Contact Us", href: "/contact-us" },
              { label: "Reviews", href: "/reviews" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  padding: "6px 0",
                  color: "rgba(255,255,255,0.62)",
                  textDecoration: "none",
                  fontSize: 14,
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Policies */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 1,
                color: "rgba(255,255,255,0.85)",
                marginBottom: 20,
              }}
            >
              Policies
            </h4>
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
              { label: "Chargeback & Refund Policy", href: "/chargeback-refund-policy" },
              { label: "Grievance", href: "/grievance" },
              { label: "Risk Management", href: "/risk-management" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  padding: "6px 0",
                  color: "rgba(255,255,255,0.62)",
                  textDecoration: "none",
                  fontSize: 14,
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 1,
                color: "rgba(255,255,255,0.85)",
                marginBottom: 20,
              }}
            >
              Company
            </h4>
            {[
              { label: "Business Profile", href: "/business-profile" },
              { label: "Company Profile", href: "/company-profile" },
              { label: "Agreements", href: "/agreements" },
              { label: "Blogs", href: "/blogs" },
              { label: "Careers", href: "/careers" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  padding: "6px 0",
                  color: "rgba(255,255,255,0.62)",
                  textDecoration: "none",
                  fontSize: 14,
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            textAlign: "center",
            color: "rgba(255,255,255,0.5)",
            fontSize: 14,
          }}
        >
          <span style={{ flex: "1 1 260px" }}>
            QuickZaps Business Solution Private Limited &copy; {new Date().getFullYear()}. All rights reserved.
          </span>

          {/* D-U-N-S Registered seal */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div
              style={{
                background: "white",
                borderRadius: 8,
                padding: 8,
                lineHeight: 0,
                display: "inline-block",
              }}
            >
              <iframe
                title="D-U-N-S Registered"
                src="https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1"
                width={114}
                height={97}
                scrolling="no"
                loading="lazy"
                style={{ border: 0, display: "block" }}
              />
            </div>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>D-U-N-S&reg; Registered</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
