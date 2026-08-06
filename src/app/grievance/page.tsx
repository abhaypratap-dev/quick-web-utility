import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Grievance",
  description: "File a grievance with QuickZaps — our grievance redressal mechanism and contact information.",
};

export default function GrievancePage() {
  return (
    <>
      <PageHeader title="Grievance Redressal" subtitle="We take your concerns seriously. Here's how to reach us." />

      <section className="section">
        <div className="policy-content container">
          <h2>Grievance Redressal Mechanism</h2>
          <p>
            QuickZaps Business Solution Private Limited is committed to addressing all customer grievances in a fair, transparent, and timely manner. If you have any complaints or concerns regarding our services, transactions, or platform experience, please reach out to us through the channels below.
          </p>

          <h2>How to File a Grievance</h2>
          <p>You may file a grievance through any of the following methods:</p>
          <ul>
            <li><strong>Email:</strong> support@quickzaps.co</li>
            <li><strong>Phone:</strong> +91 979-995-1484</li>
            <li><strong>Mail:</strong> Grievance Officer, QuickZaps Business Solution Private Limited, C/O Ruchi Jain, Soni Market Ke Piche, Udasar, Bikaner, Rajasthan - 334022</li>
          </ul>

          <h2>Resolution Timeline</h2>
          <p>We aim to acknowledge all grievances within 24 hours and resolve them within 7-15 working days, depending on the nature and complexity of the issue. If additional time is required, we will keep you informed of the progress.</p>

          <h2>Escalation</h2>
          <p>If you are not satisfied with the resolution provided, you may escalate your concern to the Grievance Officer at <strong>contact@quickzaps.co</strong> with the reference number of your original complaint.</p>
        </div>
      </section>
    </>
  );
}
