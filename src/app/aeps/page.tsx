import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  ArrowRight,
  Fingerprint,
  Banknote,
  FileText,
  Repeat,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Wifi,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AEPS — Aadhaar Enabled Payment System",
  description:
    "Offer AEPS at your shop with QuickZaps. Let customers withdraw cash, check balance, and transfer funds using just their Aadhaar number and fingerprint — no ATM card needed.",
  alternates: { canonical: "/aeps" },
};

const transactions = [
  {
    icon: Banknote,
    title: "Cash Withdrawal",
    desc: "Customers withdraw cash from their Aadhaar-linked bank account using only a fingerprint. You hand over the cash and earn a commission on every withdrawal.",
  },
  {
    icon: FileText,
    title: "Balance Enquiry",
    desc: "Instantly check the available balance of any Aadhaar-linked account — no passbook, no bank visit, no waiting in a queue.",
  },
  {
    icon: Repeat,
    title: "Aadhaar to Aadhaar Transfer",
    desc: "Move funds between two Aadhaar-linked accounts securely, with biometric authentication on every transaction.",
  },
  {
    icon: FileText,
    title: "Mini Statement",
    desc: "Print or show the last several transactions on a customer's account so they can track their money with confidence.",
  },
];

const steps = [
  {
    n: "01",
    title: "Customer enters Aadhaar",
    desc: "The customer gives their Aadhaar number and selects their bank on your QuickZaps app or portal.",
  },
  {
    n: "02",
    title: "Fingerprint scan",
    desc: "They place a finger on the certified biometric scanner connected to your device.",
  },
  {
    n: "03",
    title: "NPCI verifies",
    desc: "The request is authenticated through NPCI and the customer's bank in real time — no card, no PIN, no OTP.",
  },
  {
    n: "04",
    title: "Cash & commission",
    desc: "You hand over the cash, the customer gets a receipt, and your commission is credited instantly.",
  },
];

const benefits = [
  { icon: ShieldCheck, text: "Bank-grade biometric security, authenticated via NPCI" },
  { icon: Wifi, text: "Works anywhere with a basic internet connection" },
  { icon: UserCheck, text: "No ATM card, PIN, or internet banking required" },
  { icon: Smartphone, text: "Runs on the QuickZaps app plus a fingerprint scanner" },
  { icon: Banknote, text: "Instant commission on every successful transaction" },
  { icon: Repeat, text: "Works with any Aadhaar-linked bank account in India" },
];

const requirements = [
  "A smartphone, tablet, or computer with internet",
  "A certified biometric fingerprint scanner (we help you source one)",
  "Your Aadhaar and PAN for agent onboarding",
  "A bank account for settlement",
  "Cash float to serve withdrawals at your counter",
];

const faqs = [
  {
    q: "What is AEPS?",
    a: "AEPS stands for Aadhaar Enabled Payment System. It is a payment system built by NPCI that lets anyone access their bank account using only their Aadhaar number and fingerprint — no debit card, PIN, or internet banking needed.",
  },
  {
    q: "Which banks are supported?",
    a: "AEPS works with any bank account that is linked to the customer's Aadhaar number and is part of the NPCI network — which covers virtually every public and private sector bank in India.",
  },
  {
    q: "Do I need a special device?",
    a: "Yes. You need a certified biometric fingerprint scanner that meets UIDAI standards. QuickZaps helps you source a compatible device and set it up with the app.",
  },
  {
    q: "How much can a customer withdraw?",
    a: "Per-transaction and daily withdrawal limits are set by the customer's bank and by NPCI regulations. Your QuickZaps dashboard shows the applicable limits before you confirm a transaction.",
  },
  {
    q: "How do I earn from AEPS?",
    a: "You earn a commission on every successful AEPS transaction — withdrawals, transfers, and more. Commissions are credited to your QuickZaps wallet and settled to your bank account.",
  },
];

export default function AepsPage() {
  return (
    <>
      <PageHeader
        label="Aadhaar Enabled Payment"
        title="Banking With Just a Fingerprint"
        subtitle="Let your customers withdraw cash, check their balance, and transfer money using only their Aadhaar number and fingerprint. No ATM card. No queue. No bank branch."
      />

      {/* Intro + CTA */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ maxWidth: 860, textAlign: "center" }}>
          <div className="icon-badge" style={{ width: 72, height: 72, borderRadius: 20, margin: "0 auto 24px" }}>
            <Fingerprint size={34} />
          </div>
          <p style={{ fontSize: 18, color: "var(--gray-500)", lineHeight: 1.75, marginBottom: 28 }}>
            AEPS turns your shop into a banking point for everyone around you —
            especially in villages and small towns where the nearest ATM is far
            away or often out of cash. Every transaction is authenticated
            biometrically through NPCI, so it is as secure as it is simple.
          </p>
          <Link href="/contact-us" className="btn-primary">
            Become an AEPS Agent <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Transaction types */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">What You Can Offer</span>
            <h2 className="section-title">Four AEPS Services at Your Counter</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {transactions.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="card">
                  <div
                    className="icon-badge"
                    style={{ width: 48, height: 48, borderRadius: 12, marginBottom: 18 }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "var(--navy)",
                      marginBottom: 10,
                    }}
                  >
                    {t.title}
                  </h3>
                  <p style={{ fontSize: 14, color: "var(--gray-500)", lineHeight: 1.7 }}>
                    {t.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: "var(--primary-bg)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">How it works</span>
            <h2 className="section-title">Four Steps, Under a Minute</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {steps.map((s) => (
              <div
                key={s.n}
                style={{
                  background: "white",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--primary-light)",
                  padding: 28,
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: 30,
                    fontWeight: 700,
                    color: "var(--primary-light)",
                    lineHeight: 1,
                    marginBottom: 14,
                  }}
                >
                  {s.n}
                </span>
                <h3
                  style={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: 10,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--gray-500)", lineHeight: 1.7 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Why AEPS</span>
            <h2 className="section-title">Built for Trust, Built for Reach</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "22px 24px",
                    background: "var(--primary-bg)",
                    borderRadius: "var(--radius)",
                    border: "1px solid var(--primary-light)",
                  }}
                >
                  <div className="icon-badge" style={{ width: 46, height: 46, borderRadius: 12 }}>
                    <Icon size={22} />
                  </div>
                  <span style={{ fontWeight: 500, color: "var(--gray-700)", fontSize: 15 }}>
                    {b.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span className="section-label">Getting Started</span>
            <h2 className="section-title">What You Need</h2>
          </div>
          <div
            style={{
              background: "white",
              borderRadius: "var(--radius-lg)",
              padding: 36,
              border: "1px solid var(--gray-200)",
            }}
          >
            {requirements.map((r) => (
              <div
                key={r}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 0",
                }}
              >
                <CheckCircle size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 15, color: "var(--gray-600)" }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">AEPS FAQs</span>
            <h2 className="section-title">Common Questions</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map((faq) => (
              <details
                key={faq.q}
                style={{
                  background: "white",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--gray-200)",
                  overflow: "hidden",
                }}
              >
                <summary
                  style={{
                    padding: "20px 24px",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "var(--navy)",
                    cursor: "pointer",
                    listStyle: "none",
                  }}
                >
                  {faq.q}
                </summary>
                <div
                  style={{
                    padding: "0 24px 20px",
                    fontSize: 15,
                    color: "var(--gray-500)",
                    lineHeight: 1.7,
                  }}
                >
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link href="/contact-us" className="btn-primary">
              Start Offering AEPS <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
