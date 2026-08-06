import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Building2, Target, Eye, Users, Shield, Award, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Company Profile",
  description: "QuickZaps Business Solution Private Limited — company overview, mission, leadership, and corporate information.",
};

export default function CompanyProfilePage() {
  return (
    <>
      <PageHeader
        label="Company Profile"
        title="QuickZaps Business Solution Private Limited"
        subtitle="Bridging the gap between Bharat and banking through technology and trust."
      />

      <section className="section">
        <div className="policy-content container">
          <h2>Company Overview</h2>
          <p>
            QuickZaps Business Solution Private Limited is a technology-driven fintech company headquartered in Bikaner, Rajasthan. We provide a unified digital platform enabling retailers, distributors, and individual entrepreneurs across India to offer essential financial and utility services to their communities.
          </p>
          <p>
            Our platform processes bill payments, mobile and DTH recharges, travel bookings, insurance services, and cash management — serving as a bridge between urban digital infrastructure and the underserved populations of rural and semi-urban India.
          </p>
        </div>
      </section>

      {/* Key Info Cards */}
      <section className="section" style={{ background: "var(--gray-50)", paddingTop: 0 }}>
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
                icon: <Target size={28} color="var(--primary)" />,
                title: "Mission",
                desc: "To empower communities by turning local shops and entrepreneurs into access points for essential financial services.",
              },
              {
                icon: <Eye size={28} color="var(--primary)" />,
                title: "Vision",
                desc: "An India where every citizen, regardless of location, has access to digital financial services.",
              },
              {
                icon: <Users size={28} color="var(--primary)" />,
                title: "Our Network",
                desc: "10,000+ active service points, serving communities across multiple states in India through a growing network of retailers and distributors.",
              },
            ].map((item) => (
              <div key={item.title} className="card">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  {item.icon}
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: "var(--gray-900)" }}>{item.title}</h3>
                </div>
                <p style={{ fontSize: 15, color: "var(--gray-500)", lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="policy-content container">
          <h2>Corporate Information</h2>
          <ul>
            <li><strong>Legal Name:</strong> QuickZaps Business Solution Private Limited</li>
            <li><strong>Type:</strong> Private Limited Company</li>
            <li><strong>Industry:</strong> Fintech / Digital Financial Services</li>
            <li><strong>Registered Office:</strong> C/O Ruchi Jain, Soni Market Ke Piche, Udasar, Bikaner, Rajasthan - 334022, India</li>
            <li><strong>Website:</strong> https://quickzaps.in</li>
            <li><strong>Contact Email:</strong> contact@quickzaps.co</li>
            <li><strong>Phone:</strong> +91 979-995-1484</li>
          </ul>

          <h2>Core Competencies</h2>
          <ul>
            <li>Utility bill payments via BBPS (100+ billers)</li>
            <li>Mobile and DTH recharge across all major operators</li>
            <li>Domestic and international travel booking (trains, flights, buses)</li>
            <li>Insurance services (life, health, motor, general)</li>
            <li>Secure cash deposit and withdrawal services</li>
            <li>RESTful API-based integration for third-party platforms</li>
          </ul>

          <h2>Strengths</h2>
          <ul>
            <li><strong>Zero Investment Model:</strong> Partners can start earning without any upfront capital</li>
            <li><strong>Instant Settlements:</strong> Real-time processing and quick payouts</li>
            <li><strong>Secure Platform:</strong> Multi-layer encryption, authentication controls, and regular security audits</li>
            <li><strong>24/7 Support:</strong> Dedicated customer service team available round the clock</li>
            <li><strong>Scalable Architecture:</strong> Built to handle high-volume transaction loads reliably</li>
          </ul>

          <h2>Compliance & Governance</h2>
          <p>
            QuickZaps operates in compliance with applicable Indian laws and regulations, including but not limited to RBI guidelines, IT Act provisions, and data protection standards. Our internal risk management framework, KYC processes, and transaction monitoring systems are designed to prevent fraud, money laundering, and unauthorized activities.
          </p>
        </div>
      </section>
    </>
  );
}
