import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with QuickZaps — become an agent, ask questions, or reach our support team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact Us"
        title="Get in Touch With Us"
        subtitle="Have questions or ready to become an agent? We'd love to hear from you."
      />

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
            }}
          >
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: "var(--gray-900)", marginBottom: 24 }}>
                Reach Out to Us
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { icon: <Mail size={20} />, label: "Email", value: "info@quickzaps.in", href: "mailto:info@quickzaps.in" },
                  { icon: <Phone size={20} />, label: "Phone", value: "+91 979-995-1484", href: "tel:+919799951484" },
                  { icon: <MapPin size={20} />, label: "Address", value: "C/O Ruchi Jain, Soni Market Ke Piche, Udasar, Bikaner, Rajasthan - 334022" },
                  { icon: <Clock size={20} />, label: "Business Hours", value: "Monday - Saturday, 10:00 AM - 7:00 PM IST" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: 16 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: "var(--primary-light)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--primary)",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p style={{ fontSize: 13, color: "var(--gray-400)", marginBottom: 4, fontWeight: 500 }}>
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          style={{ fontSize: 15, color: "var(--gray-700)", textDecoration: "none", fontWeight: 500 }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ fontSize: 15, color: "var(--gray-700)", fontWeight: 500 }}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h3 style={{ fontSize: 22, fontWeight: 600, color: "var(--gray-900)", marginBottom: 24 }}>
                Send us a message
              </h3>
              <form style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 500, color: "var(--gray-700)", display: "block", marginBottom: 6 }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 8,
                      border: "1px solid var(--gray-200)",
                      fontSize: 15,
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 500, color: "var(--gray-700)", display: "block", marginBottom: 6 }}>
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 8,
                      border: "1px solid var(--gray-200)",
                      fontSize: 15,
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 500, color: "var(--gray-700)", display: "block", marginBottom: 6 }}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 8,
                      border: "1px solid var(--gray-200)",
                      fontSize: 15,
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 500, color: "var(--gray-700)", display: "block", marginBottom: 6 }}>
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us how we can help..."
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 8,
                      border: "1px solid var(--gray-200)",
                      fontSize: 15,
                      outline: "none",
                      resize: "vertical",
                    }}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Submit
                </button>
                <p style={{ fontSize: 13, color: "var(--gray-400)", textAlign: "center" }}>
                  You&apos;ll hear from us within a day!
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
