import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { ArrowRight, CheckCircle, Plane, Monitor, Banknote, Receipt, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: "QuickZaps offers Travel, ERP, Financial Services, Quick Bill Payment, and Recharge Exchange — all from one platform.",
};

const services = [
  {
    icon: <Smartphone size={36} color="var(--primary)" />,
    title: "Recharge Exchange",
    tagline: "Instant Mobile, DTH & OTT Recharges",
    desc: "Our flagship recharge platform lets agents recharge prepaid/postpaid mobile phones, DTH connections, and OTT subscriptions across all major operators. RESTful APIs deliver the fastest response for web and mobile integrations.",
    points: [
      "All major telecom operators supported",
      "DTH recharge for Tata Play, Airtel, Dish TV & more",
      "OTT subscription plans (Netflix, Hotstar, etc.)",
      "24x7 support with instant commission payouts",
    ],
    ideal: "Retailers, mobile shops, and API integrators looking for reliable recharge solutions.",
    href: "/recharge-exchange",
    highlight: true,
  },
  {
    icon: <Plane size={36} color="var(--primary)" />,
    title: "Travel",
    tagline: "Tickets, Hotels & Holiday Packages",
    desc: "Turn your shop into a full-service travel agency. Book train, bus, and flight tickets, reserve hotels, and offer holiday packages — all from a single dashboard.",
    points: [
      "IRCTC train tickets, bus & flight bookings",
      "Hotel reservations across India and international destinations",
      "Curated holiday packages for families and groups",
      "Earn attractive commissions on every booking",
    ],
    ideal: "Travel agents, retailers in towns and villages, and anyone serving frequent travellers.",
    href: "/services",
    highlight: false,
  },
  {
    icon: <Monitor size={36} color="var(--primary)" />,
    title: "ERP Solutions",
    tagline: "Education, Medical & Accounting Software",
    desc: "We offer tailored ERP software solutions for education institutions, medical practices, and accounting firms — helping businesses digitize operations and improve efficiency.",
    points: [
      "School & college management systems",
      "Clinic and hospital management software",
      "GST-compliant accounting and invoicing tools",
      "Cloud-based, accessible from any device",
    ],
    ideal: "Schools, colleges, hospitals, clinics, CA firms, and small-to-medium businesses.",
    href: "/services",
    highlight: false,
  },
  {
    icon: <Banknote size={36} color="var(--primary)" />,
    title: "Financial Services",
    tagline: "Loans, Insurance & More",
    desc: "Help your customers access financial products like personal loans, business loans, life insurance, health insurance, motor insurance, and more — all with paperless onboarding.",
    points: [
      "Personal, business, and home loan facilitation",
      "Life, health, and motor insurance from top insurers",
      "Instant policy generation and documentation",
      "Training and support from QuickZaps experts",
    ],
    ideal: "Families, individuals, drivers, small business owners — anyone looking for financial products.",
    href: "/services",
    highlight: false,
  },
  {
    icon: <Receipt size={36} color="var(--primary)" />,
    title: "Quick Bill Payment",
    tagline: "Electricity, LIC Premiums & More",
    desc: "Accept bill payments for electricity, water, gas, broadband, LIC insurance premiums, and other utilities instantly via BBPS. Save your customers time and earn on every payment.",
    points: [
      "100+ billers integrated via BBPS",
      "LIC and insurance premium payment support",
      "Electricity, water, gas, and broadband bills",
      "Commission earned on every bill payment",
    ],
    ideal: "Busy households, elderly, and people without digital access.",
    href: "/services",
    highlight: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Essential Digital Services, Right From Your Shop"
        subtitle="Five powerful service categories — one unified platform."
      />

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
            {services.map((s) => (
              <div
                key={s.title}
                style={{
                  display: "flex",
                  gap: 40,
                  alignItems: "flex-start",
                  padding: 32,
                  borderRadius: 16,
                  border: s.highlight ? "2px solid var(--primary)" : "1px solid var(--gray-200)",
                  background: s.highlight ? "var(--primary-light)" : "white",
                  position: "relative",
                  flexWrap: "wrap",
                }}
              >
                {s.highlight && (
                  <span
                    style={{
                      position: "absolute",
                      top: -12,
                      left: 24,
                      background: "var(--primary)",
                      color: "white",
                      padding: "4px 16px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: 1,
                    }}
                  >
                    Featured
                  </span>
                )}
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 16,
                    background: s.highlight ? "white" : "var(--primary-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {s.icon}
                </div>
                <div style={{ flex: 1, minWidth: 280 }}>
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--gray-900)", marginBottom: 4 }}>
                    {s.title}
                  </h2>
                  <h3 style={{ fontSize: 16, fontWeight: 500, color: "var(--primary)", marginBottom: 16 }}>
                    {s.tagline}
                  </h3>
                  <p style={{ fontSize: 15, color: "var(--gray-500)", lineHeight: 1.7, marginBottom: 20 }}>
                    {s.desc}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                    {s.points.map((p) => (
                      <div key={p} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <CheckCircle size={16} color="var(--primary)" />
                        <span style={{ fontSize: 14, color: "var(--gray-600)" }}>{p}</span>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontSize: 13, color: "var(--gray-400)", fontStyle: "italic", marginBottom: 16 }}>
                    <strong style={{ color: "var(--gray-600)" }}>Ideal For:</strong> {s.ideal}
                  </p>
                  {s.highlight && (
                    <Link href={s.href} className="btn-primary" style={{ fontSize: 14, padding: "10px 24px" }}>
                      Explore Recharge Exchange <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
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
