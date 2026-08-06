import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  ArrowRight,
  CreditCard,
  Banknote,
  FileText,
  ShieldCheck,
  Smartphone,
  Wallet,
  Wifi,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "mATM — Micro ATM at Your Shop",
  description:
    "Turn your shop into a Micro ATM with QuickZaps. Let customers withdraw cash and check balance with any bank debit card — no ATM machine needed.",
  alternates: { canonical: "/matm" },
};

const transactions = [
  {
    icon: Banknote,
    title: "Cash Withdrawal",
    desc: "Customers swipe any bank's debit card on your micro-ATM device and withdraw cash on the spot. You hand over the cash and earn a commission on every withdrawal.",
  },
  {
    icon: FileText,
    title: "Balance Enquiry",
    desc: "Check the available balance on any debit card instantly — no need to visit a branch or find a working ATM.",
  },
  {
    icon: Wallet,
    title: "Cash Deposit",
    desc: "Accept cash deposits against a linked bank account, so customers can bank both ways from the same counter.",
  },
  {
    icon: FileText,
    title: "Printed Receipt",
    desc: "Every transaction prints or sends a receipt, so customers leave with proof just like at a bank ATM.",
  },
];

const steps = [
  {
    n: "01",
    title: "Customer swipes card",
    desc: "The customer swipes or inserts their debit card into the micro-ATM device connected to your QuickZaps app.",
  },
  {
    n: "02",
    title: "PIN entry",
    desc: "They enter their card PIN on the device keypad — the same PIN they use at any bank ATM.",
  },
  {
    n: "03",
    title: "Bank verifies",
    desc: "The transaction is authenticated in real time with the customer's bank through the card network.",
  },
  {
    n: "04",
    title: "Cash & commission",
    desc: "You hand over the cash, the customer gets a receipt, and your commission is credited instantly.",
  },
];

const benefits = [
  { icon: ShieldCheck, text: "Secure, PIN-based authentication on every transaction" },
  { icon: CreditCard, text: "Works with any bank's debit card — no restrictions" },
  { icon: Wifi, text: "Works anywhere with a basic internet connection" },
  { icon: Smartphone, text: "Runs on the QuickZaps app plus a micro-ATM swipe device" },
  { icon: Banknote, text: "Instant commission on every successful transaction" },
  { icon: Wallet, text: "Cash-in and cash-out from a single counter" },
];

const requirements = [
  "A smartphone, tablet, or computer with internet",
  "A certified micro-ATM card-swipe device (we help you source one)",
  "Your Aadhaar and PAN for agent onboarding",
  "A bank account for settlement",
  "Cash float to serve withdrawals at your counter",
];

const faqs = [
  {
    q: "What is a Micro ATM (mATM)?",
    a: "A Micro ATM is a small card-swipe device that lets your shop function like a bank ATM. Customers use their own debit card and PIN to withdraw cash, check balance, or deposit money — no ATM machine required.",
  },
  {
    q: "How is mATM different from AEPS?",
    a: "mATM authenticates with a debit card and PIN, while AEPS authenticates with an Aadhaar number and fingerprint. Offering both means you can serve customers whether or not they carry a card.",
  },
  {
    q: "Which cards are supported?",
    a: "Any debit card issued by a bank in India that runs on the RuPay, Visa, or Mastercard networks can be used at your mATM counter.",
  },
  {
    q: "Do I need a special device?",
    a: "Yes. You need a certified micro-ATM card-swipe device. QuickZaps helps you source a compatible device and set it up with the app.",
  },
  {
    q: "How do I earn from mATM?",
    a: "You earn a commission on every successful mATM transaction — withdrawals, deposits, and balance enquiries. Commissions are credited to your QuickZaps wallet and settled to your bank account.",
  },
];

export default function MatmPage() {
  return (
    <>
      <PageHeader
        label="Micro ATM"
        title="Your Shop, Now a Micro ATM"
        subtitle="Let your customers withdraw cash, check their balance, and deposit money using any bank's debit card. No ATM machine. No queue. No bank branch."
      />

      {/* Intro + CTA */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ maxWidth: 860, textAlign: "center" }}>
          <div className="icon-badge" style={{ width: 72, height: 72, borderRadius: 20, margin: "0 auto 24px" }}>
            <CreditCard size={34} />
          </div>
          <p style={{ fontSize: 18, color: "var(--gray-500)", lineHeight: 1.75, marginBottom: 28 }}>
            mATM turns your shop into a banking point for anyone carrying a
            debit card — especially useful where the nearest ATM is far away
            or often out of cash. Every transaction is PIN-authenticated
            through the customer&apos;s own bank, so it is as secure as it is
            simple.
          </p>
          <Link href="/contact-us" className="btn-primary">
            Become an mATM Agent <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Transaction types */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">What You Can Offer</span>
            <h2 className="section-title">Four mATM Services at Your Counter</h2>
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
            <span className="section-label">Why mATM</span>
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
            <span className="section-label">mATM FAQs</span>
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
              Start Offering mATM <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
