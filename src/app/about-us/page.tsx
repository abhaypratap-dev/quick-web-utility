import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover the story behind QuickZaps — empowering local retailers and communities with essential digital financial services.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Us"
        title="Discover the Story Behind Our Impact"
        subtitle="Financial access is not a luxury — it's a necessity. That belief gave rise to QuickZaps."
      />

      {/* Intro */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800, textAlign: "center" }}>
          <p style={{ fontSize: 18, color: "var(--gray-600)", lineHeight: 1.8, marginBottom: 16 }}>
            While crores of Indians still lacked access to digital banking and financial tools, we built a platform to change that.
            <strong style={{ color: "var(--gray-800)" }}> QuickZaps empowers local retailers, distributors, and individuals</strong> to offer secure, essential financial services — bridging the gap between Bharat and banking.
          </p>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
              marginTop: 48,
            }}
          >
            {[
              { value: "80%", label: "Agent satisfaction rate" },
              { value: "55%", label: "Increase in partner income" },
              { value: "10K+", label: "Active service points" },
            ].map((s) => (
              <div key={s.label}>
                <p className="gradient-text" style={{ fontSize: 42, fontWeight: 800 }}>
                  {s.value}
                </p>
                <p style={{ fontSize: 14, color: "var(--gray-500)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Goals */}
      <section className="section" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                title: "Our Mission",
                text: "To empower communities by turning local shops and entrepreneurs into access points for essential financial services.",
              },
              {
                title: "Vision",
                text: "We envision an India where every citizen regardless of location has access to digital financial services.",
              },
              {
                title: "Future Goals",
                text: "Our primary goals include enhancing client satisfaction, driving operational excellence, and continue simplifying finance for rural and semi-urban India.",
              },
            ].map((item) => (
              <div key={item.title} className="card">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <CheckCircle size={24} color="var(--primary)" />
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: "var(--gray-900)" }}>
                    {item.title}
                  </h3>
                </div>
                <p style={{ fontSize: 15, color: "var(--gray-500)", lineHeight: 1.7 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Our Values</span>
            <h2 className="section-title">
              Values that guide every transaction, every partner, and every step forward.
            </h2>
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
                title: "Integrity",
                desc: "We operate with full honesty, transparency, and accountability.",
                points: ["Customer-first approach", "Clear commission structures"],
              },
              {
                title: "Innovation",
                desc: "We use smart, scalable tech to solve real-world problems.",
                points: ["User-friendly agent platform", "Constant service upgrades"],
              },
              {
                title: "Collaboration",
                desc: "We grow together — with our agents, teams, and communities.",
                points: ["Inclusive partnership model", "Supportive onboarding and training"],
              },
            ].map((v) => (
              <div key={v.title} className="card">
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--gray-900)", marginBottom: 8 }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: 15, color: "var(--gray-500)", marginBottom: 16, lineHeight: 1.7 }}>
                  {v.desc}
                </p>
                {v.points.map((p) => (
                  <div key={p} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <CheckCircle size={16} color="var(--green-500)" />
                    <span style={{ fontSize: 14, color: "var(--gray-600)" }}>{p}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
