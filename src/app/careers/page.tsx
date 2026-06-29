import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the QuickZaps team and help us empower communities across India with digital financial services.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader label="Careers" title="Join Our Team" subtitle="Help us build the future of accessible digital financial services in India." />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 18, color: "var(--gray-500)", marginBottom: 24 }}>
            We&apos;re always looking for passionate people to join our team. Check back soon for open positions!
          </p>
          <p style={{ fontSize: 15, color: "var(--gray-400)" }}>
            In the meantime, send your resume to <strong style={{ color: "var(--gray-700)" }}>careers@quickzaps.in</strong>
          </p>
        </div>
      </section>
    </>
  );
}
