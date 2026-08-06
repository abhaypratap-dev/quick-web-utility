import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "QuickZaps offers AEPS, Domestic Money Transfer, Cash Deposit & Withdrawal, Mini ATM, Bill Payments, Recharge, Travel, Insurance, ERP and Quick Recharge Trade — all from one platform.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Essential Digital Services, Right From Your Shop"
        subtitle={`${services.length} powerful service categories — one unified platform.`}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.slug}
                  id={s.slug}
                  style={{
                    display: "flex",
                    gap: 36,
                    alignItems: "flex-start",
                    padding: 36,
                    borderRadius: "var(--radius-lg)",
                    border: s.featured
                      ? "1.5px solid var(--primary)"
                      : "1px solid var(--gray-200)",
                    background: s.featured ? "var(--primary-bg)" : "white",
                    position: "relative",
                    flexWrap: "wrap",
                  }}
                >
                  {s.featured && (
                    <span
                      style={{
                        position: "absolute",
                        top: -12,
                        left: 28,
                        background: "var(--primary)",
                        color: "white",
                        padding: "4px 16px",
                        borderRadius: 20,
                        fontSize: 11,
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      Featured
                    </span>
                  )}
                  <div
                    className="icon-badge"
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 18,
                      background: s.featured ? "white" : "var(--primary-light)",
                    }}
                  >
                    <Icon size={32} />
                  </div>
                  <div style={{ flex: 1, minWidth: 280 }}>
                    <h2
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: "var(--navy)",
                        marginBottom: 4,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {s.title}
                    </h2>
                    <h3
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: "var(--primary)",
                        marginBottom: 16,
                      }}
                    >
                      {s.tagline}
                    </h3>
                    <p
                      style={{
                        fontSize: 15,
                        color: "var(--gray-500)",
                        lineHeight: 1.75,
                        marginBottom: 20,
                      }}
                    >
                      {s.desc}
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: 10,
                        marginBottom: 20,
                      }}
                    >
                      {s.points.map((p) => (
                        <div
                          key={p}
                          style={{ display: "flex", alignItems: "center", gap: 10 }}
                        >
                          <CheckCircle
                            size={16}
                            color="var(--primary)"
                            style={{ flexShrink: 0 }}
                          />
                          <span style={{ fontSize: 14, color: "var(--gray-600)" }}>
                            {p}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p
                      style={{
                        fontSize: 13,
                        color: "var(--gray-400)",
                        marginBottom: 16,
                      }}
                    >
                      <strong style={{ color: "var(--gray-600)" }}>Ideal For:</strong>{" "}
                      {s.ideal}
                    </p>
                    {/* Only services with their own page get a CTA; the rest link here. */}
                    {!s.href.startsWith("/services") && (
                      <Link
                        href={s.href}
                        className="btn-primary"
                        style={{ fontSize: 14, padding: "11px 26px" }}
                      >
                        Explore {s.title} <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: 64 }}>
            <Link href="/contact-us" className="btn-primary">
              Become an Agent <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
