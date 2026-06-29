import type { Metadata } from "next";
import Link from "next/link";
import {
  Smartphone,
  Tv,
  PlayCircle,
  ArrowRight,
  Headphones,
  Zap,
  Puzzle,
  Monitor,
  CheckCircle,
  Shield,
  Clock,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Recharge Exchange",
  description: "QuickZaps Recharge Exchange — instant Mobile, DTH & OTT recharges with 24x7 support, RESTful APIs, and the fastest response times.",
};

export default function RechargeExchangePage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
          padding: "100px 0 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(22, 163, 74, 0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -50,
            left: -50,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(22, 163, 74, 0.08)",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(22, 163, 74, 0.15)",
                  border: "1px solid rgba(22, 163, 74, 0.3)",
                  borderRadius: 50,
                  padding: "6px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#4ade80",
                  marginBottom: 24,
                }}
              >
                <Zap size={14} /> Powered by QuickZaps
              </div>
              <h1
                style={{
                  fontSize: 48,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  marginBottom: 20,
                }}
              >
                Welcome to{" "}
                <span style={{ color: "#4ade80" }}>Recharge Exchange</span>
              </h1>
              <p
                style={{
                  fontSize: 18,
                  color: "#94a3b8",
                  lineHeight: 1.7,
                  marginBottom: 32,
                  maxWidth: 500,
                }}
              >
                Since the telecommunication industry came into being, it has become a vital part of daily life and emerged as a major direct communication channel for the common man. Our single platform for recharges makes these services conveniently accessible to all. QuickZaps Recharge Exchange is a trusted name in the domain. We believe in the best service to make the platform reliable.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link href="/contact-us" className="btn-primary">
                  Get Started <ArrowRight size={18} />
                </Link>
                <Link
                  href="https://login.quickzaps.org/"
                  target="_blank"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "14px 28px",
                    background: "transparent",
                    color: "white",
                    border: "2px solid rgba(255,255,255,0.2)",
                    borderRadius: 50,
                    fontSize: 16,
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "all 0.3s",
                  }}
                >
                  Login to Portal
                </Link>
              </div>
            </div>

            {/* Right side - Service cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              {[
                { icon: <Smartphone size={28} />, label: "Mobile Recharge", sub: "All Operators" },
                { icon: <Tv size={28} />, label: "DTH Recharge", sub: "Tata Play, Airtel, Dish TV" },
                { icon: <PlayCircle size={28} />, label: "OTT Plans", sub: "Netflix, Hotstar & more" },
                { icon: <Zap size={28} />, label: "API Integration", sub: "RESTful APIs" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 16,
                    padding: 24,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 14,
                      background: "rgba(22, 163, 74, 0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4ade80",
                      margin: "0 auto 12px",
                    }}
                  >
                    {item.icon}
                  </div>
                  <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: "#64748b" }}>{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">Built for Speed, Scale & Reliability</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                icon: <Headphones size={32} color="var(--primary)" />,
                title: "24x7 Support",
                desc: "Our customer service is best in class and committed to serve you 24x7 for your queries and questions.",
              },
              {
                icon: <Zap size={32} color="var(--primary)" />,
                title: "Fast Response",
                desc: "We use RESTful APIs which deliver the fastest response over requests made from web or mobile devices.",
              },
              {
                icon: <Puzzle size={32} color="var(--primary)" />,
                title: "Easy Integration",
                desc: "Sign up and go with easy integration features for your web and mobile applications.",
              },
              {
                icon: <Monitor size={32} color="var(--primary)" />,
                title: "For All Platforms",
                desc: "No worries about which technology your application is built on — we support all of them.",
              },
            ].map((f) => (
              <div key={f.title} className="card" style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: "var(--primary-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--gray-900)", marginBottom: 8 }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--gray-500)", lineHeight: 1.7 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Recharge Services</span>
            <h2 className="section-title">What You Can Offer</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                icon: <Smartphone size={28} color="var(--primary)" />,
                title: "Mobile Recharge",
                desc: "Recharge any prepaid or postpaid mobile number across all major telecom operators — Jio, Airtel, Vi, BSNL, and more. Instant processing with real-time status updates.",
                points: ["All major operators supported", "Prepaid & postpaid plans", "Instant confirmation"],
              },
              {
                icon: <Tv size={28} color="var(--primary)" />,
                title: "DTH Recharge",
                desc: "Recharge DTH connections for Tata Play, Airtel Digital TV, Dish TV, Sun Direct, and more. Help your customers stay entertained without visiting service centers.",
                points: ["All DTH providers", "Channel pack selection", "Real-time activation"],
              },
              {
                icon: <PlayCircle size={28} color="var(--primary)" />,
                title: "OTT Subscriptions",
                desc: "Enable subscription payments for Netflix, Disney+ Hotstar, Amazon Prime, SonyLIV, and other OTT platforms. A growing market with high customer demand.",
                points: ["Major OTT platforms", "Subscription & top-up plans", "Growing revenue stream"],
              },
            ].map((s) => (
              <div key={s.title} className="card">
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: "var(--primary-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                  }}
                >
                  {s.icon}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: "var(--gray-900)", marginBottom: 8 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--gray-500)", lineHeight: 1.7, marginBottom: 16 }}>
                  {s.desc}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {s.points.map((p) => (
                    <div key={p} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <CheckCircle size={14} color="var(--primary)" />
                      <span style={{ fontSize: 13, color: "var(--gray-600)" }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 32,
              textAlign: "center",
            }}
          >
            {[
              { icon: <Users size={28} color="var(--primary)" />, value: "10,000+", label: "Active Retailers" },
              { icon: <Shield size={28} color="var(--primary)" />, value: "99.9%", label: "Uptime Guarantee" },
              { icon: <Clock size={28} color="var(--primary)" />, value: "<2s", label: "Avg. Response Time" },
              { icon: <Zap size={28} color="var(--primary)" />, value: "100+", label: "Operators Supported" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: "var(--primary-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                  }}
                >
                  {stat.icon}
                </div>
                <p style={{ fontSize: 36, fontWeight: 800, color: "var(--gray-900)", marginBottom: 4 }}>
                  {stat.value}
                </p>
                <p style={{ fontSize: 14, color: "var(--gray-500)" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Integration CTA */}
      <section
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          padding: "64px 0",
          color: "white",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>
            Ready to Integrate?
          </h2>
          <p style={{ fontSize: 16, color: "#94a3b8", maxWidth: 500, margin: "0 auto 28px", lineHeight: 1.7 }}>
            Our RESTful APIs make it easy to integrate recharge services into your existing web or mobile application. Sign up and go live in minutes.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact-us" className="btn-primary">
              Contact Us <ArrowRight size={18} />
            </Link>
            <Link
              href="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 28px",
                background: "transparent",
                color: "white",
                border: "2px solid rgba(255,255,255,0.2)",
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
