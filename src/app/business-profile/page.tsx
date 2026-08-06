import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Headphones, Zap, Puzzle, Monitor } from "lucide-react";

export const metadata: Metadata = {
  title: "Business Profile & Module",
  description: "Learn about QuickZaps' business modules, API capabilities, and service offerings for partners and merchants.",
};

export default function BusinessProfilePage() {
  return (
    <>
      <PageHeader
        label="Business Profile"
        title="Business Profile & Module"
        subtitle="A single platform for digital financial services — conveniently accessible to all."
      />

      <section className="section">
        <div className="policy-content container">
          <h2>About QuickZaps</h2>
          <p>
            Welcome to QuickZaps. Since the digital financial services industry has become a vital part of daily life, it has emerged as a major enabler for the common man. Our single platform for digital financial and utility services makes these services conveniently accessible to all. QuickZaps is a trusted name in the fintech domain market. We believe in providing the best service to make the platform reliable and accessible for everyone.
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="section" style={{ background: "var(--gray-50)", paddingTop: 0 }}>
        <div className="container">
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

      <section className="section">
        <div className="policy-content container">
          <h2>Service Modules</h2>
          <p>QuickZaps offers a comprehensive suite of digital service modules to empower retailers, distributors, and individual partners:</p>
          <ul>
            <li><strong>Utility Bill Payments (BBPS):</strong> Accept payments for electricity, water, LPG gas, broadband, and 100+ billers via the Bharat Bill Payment System.</li>
            <li><strong>Mobile & DTH Recharge:</strong> Instant prepaid/postpaid mobile and DTH recharges across all major telecom and DTH operators.</li>
            <li><strong>Travel Bookings:</strong> Book train, bus, and flight tickets through our integrated travel portal.</li>
            <li><strong>Insurance Services:</strong> Offer life, health, motor, and general insurance plans from top insurers with paperless onboarding.</li>
            <li><strong>Cash Deposit & Withdrawal:</strong> Enable customers to deposit or withdraw cash through secure banking channels.</li>
          </ul>

          <h2>Technology & Integration</h2>
          <p>QuickZaps is built on a robust technology stack designed for scale, security, and reliability. Our platform offers:</p>
          <ul>
            <li>RESTful API architecture for seamless third-party integration</li>
            <li>Real-time transaction processing and instant settlements</li>
            <li>Multi-layer security with encryption and authentication controls</li>
            <li>Cross-platform compatibility (web, Android, iOS)</li>
            <li>Dedicated dashboard for merchants with real-time reporting</li>
          </ul>

          <h2>Contact Us</h2>
          <p>
            <strong>QuickZaps Business Solution Private Limited</strong><br />
            Email: contact@quickzaps.co<br />
            Address: C/O Ruchi Jain, Soni Market Ke Piche, Udasar, Bikaner, Rajasthan - 334022<br />
            Phone: +91 979-995-1484
          </p>
        </div>
      </section>
    </>
  );
}
