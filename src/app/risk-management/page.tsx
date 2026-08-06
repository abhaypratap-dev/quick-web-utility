import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Risk Management",
  description: "QuickZaps' risk management framework — fraud prevention, transaction monitoring, KYC compliance, and security measures.",
};

export default function RiskManagementPage() {
  return (
    <>
      <PageHeader
        lastUpdated="01 Jan, 2026"
        title="Risk Management Policy"
        subtitle="Our comprehensive framework for ensuring secure, compliant, and trustworthy financial services."
      />

      <section className="section">
        <div className="policy-content container">
          <h2>1. Introduction</h2>
          <p>
            QuickZaps Business Solution Private Limited (&quot;QuickZaps&quot;) is committed to maintaining the highest standards of risk management across all its operations. As a digital financial services platform facilitating bill payments, recharges, travel bookings, insurance services, and cash management, we recognize the critical importance of identifying, assessing, mitigating, and monitoring risks to protect our users, merchants, partners, and the integrity of our platform.
          </p>

          <h2>2. Risk Management Framework</h2>
          <p>Our risk management framework is designed around four core pillars:</p>
          <ul>
            <li><strong>Risk Identification:</strong> Continuously scanning for emerging threats across transaction processing, user onboarding, technology infrastructure, and regulatory compliance.</li>
            <li><strong>Risk Assessment:</strong> Evaluating the likelihood and potential impact of identified risks using quantitative and qualitative methodologies.</li>
            <li><strong>Risk Mitigation:</strong> Implementing controls, policies, and technology safeguards to reduce risks to acceptable levels.</li>
            <li><strong>Risk Monitoring:</strong> Ongoing surveillance through automated systems, periodic reviews, and reporting to senior management.</li>
          </ul>

          <h2>3. Transaction Risk Management</h2>
          <h3>3.1 Real-Time Transaction Monitoring</h3>
          <p>All transactions processed through the QuickZaps platform are subject to real-time monitoring. Our systems flag and escalate transactions that meet predefined risk criteria, including:</p>
          <ul>
            <li>Unusually large transaction amounts</li>
            <li>High-frequency transactions from a single account in a short time period</li>
            <li>Transactions from devices or locations inconsistent with user history</li>
            <li>Patterns indicative of structuring or layering (potential money laundering indicators)</li>
          </ul>

          <h3>3.2 Velocity Checks</h3>
          <p>We enforce velocity limits on transactions to prevent abuse. These limits include daily transaction caps, maximum single-transaction amounts, and frequency limits per user/merchant — all configurable based on risk assessment of the merchant or user category.</p>

          <h3>3.3 Chargeback and Fraud Tracking</h3>
          <p>QuickZaps maintains chargeback-to-sales (CTS) and fraud-to-sales (FTS) ratios for all merchants. Merchants exceeding acceptable thresholds are subject to enhanced monitoring, security deposit requirements, settlement holds, or account suspension. Please refer to our Chargeback & Refund Policy for the full lifecycle details.</p>

          <h2>4. Merchant Onboarding Risk Assessment</h2>
          <p>Before activating any merchant or retailer on the QuickZaps platform, we conduct a risk assessment that includes:</p>
          <ul>
            <li>KYC verification of the merchant (identity, address, and business documentation)</li>
            <li>Background screening against sanctions lists and adverse media</li>
            <li>Business model assessment to identify high-risk categories</li>
            <li>Initial risk scoring and tier assignment</li>
          </ul>
          <p>Merchants categorized as high risk may be subject to enhanced due diligence, additional documentation requirements, security deposit obligations, and more frequent reviews.</p>

          <h2>5. Technology & Cybersecurity Risk</h2>
          <p>We employ robust cybersecurity measures to protect our platform, infrastructure, and user data:</p>
          <ul>
            <li><strong>Data Encryption:</strong> All sensitive data is encrypted in transit and at rest using industry-standard protocols.</li>
            <li><strong>Access Controls:</strong> Role-based access with multi-factor authentication for internal systems.</li>
            <li><strong>Vulnerability Management:</strong> Regular penetration testing and vulnerability assessments.</li>
            <li><strong>Incident Response:</strong> A documented incident response plan with defined escalation paths and recovery procedures.</li>
            <li><strong>Business Continuity:</strong> Disaster recovery plans and redundant infrastructure to ensure minimal service disruption.</li>
          </ul>

          <h2>6. Regulatory & Compliance Risk</h2>
          <p>QuickZaps operates in compliance with applicable Indian laws and regulations. Our compliance program includes:</p>
          <ul>
            <li>Adherence to RBI guidelines for payment intermediaries and digital financial services</li>
            <li>KYC/AML (Know Your Customer / Anti-Money Laundering) compliance</li>
            <li>Compliance with IT Act, 2000 and related data protection regulations</li>
            <li>Card network rules and standards (Visa, Mastercard, RuPay)</li>
            <li>Periodic internal and external audits</li>
          </ul>

          <h2>7. Operational Risk</h2>
          <p>We manage operational risk through:</p>
          <ul>
            <li>Standard operating procedures (SOPs) for all critical business functions</li>
            <li>Staff training on risk awareness, fraud identification, and compliance protocols</li>
            <li>Segregation of duties to prevent conflicts of interest</li>
            <li>Automated reconciliation and settlement processes to minimize manual errors</li>
          </ul>

          <h2>8. Merchant Risk Classification</h2>
          <p>Merchants are classified into risk tiers (Low, Medium, High) based on factors including business type, transaction volumes, chargeback history, and geographic risk. Higher-tier merchants are subject to:</p>
          <ul>
            <li>Reduced settlement cycles</li>
            <li>Higher security deposit requirements</li>
            <li>More frequent transaction monitoring reviews</li>
            <li>Periodic re-verification of KYC documentation</li>
          </ul>

          <h2>9. Reporting & Escalation</h2>
          <p>Suspicious activities and risk events are reported and escalated through defined internal channels. Where required by law, reports are filed with appropriate regulatory or law enforcement authorities. QuickZaps cooperates fully with lawful investigations.</p>

          <h2>10. Policy Review</h2>
          <p>This Risk Management Policy is reviewed periodically and updated as needed to reflect changes in the regulatory environment, business operations, technology landscape, and emerging risk trends.</p>

          <h2>Contact Us</h2>
          <p>
            For risk management inquiries, contact us at:<br />
            <strong>Email:</strong> support@quickzaps.co<br />
            <strong>Phone:</strong> +91 979-995-1484<br />
            <strong>Address:</strong> C/O Ruchi Jain, Soni Market Ke Piche, Udasar, Bikaner, Rajasthan - 334022
          </p>
        </div>
      </section>
    </>
  );
}
