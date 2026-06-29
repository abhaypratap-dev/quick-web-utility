import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Agreements of Tie-up Services",
  description: "Terms governing QuickZaps' partnerships with merchants, distributors, and service providers for tie-up services.",
};

export default function AgreementsPage() {
  return (
    <>
      <PageHeader
        lastUpdated="01 Jan, 2026"
        title="Agreements of Tie-up Services"
        subtitle="Terms and conditions governing partnerships with QuickZaps for service providers, merchants, and distributors."
      />

      <section className="section">
        <div className="policy-content container">
          <h2>1. Introduction</h2>
          <p>
            This document outlines the general terms and conditions applicable to all tie-up service agreements entered into between QuickZaps Business Solution Private Limited (&quot;QuickZaps&quot;, &quot;Company&quot;) and its service partners, merchants, distributors, and third-party providers (collectively, &quot;Partners&quot;). These terms supplement any specific agreements executed between QuickZaps and individual Partners.
          </p>

          <h2>2. Scope of Partnership</h2>
          <p>Partners engaged with QuickZaps may provide or facilitate one or more of the following service categories through the QuickZaps platform:</p>
          <ul>
            <li>Utility bill payment processing (via BBPS)</li>
            <li>Mobile and DTH recharge services</li>
            <li>Travel booking and ticketing services</li>
            <li>Insurance product distribution</li>
            <li>Cash deposit and withdrawal services</li>
            <li>Technology and API integration services</li>
            <li>Banking correspondence and payment facilitation</li>
          </ul>
          <p>The specific scope of each partnership is defined in the individual service agreement executed between the parties.</p>

          <h2>3. Partner Obligations</h2>
          <p>All Partners agree to:</p>
          <ul>
            <li>Comply with all applicable laws, regulations, and QuickZaps policies</li>
            <li>Maintain necessary licenses, certifications, and regulatory approvals</li>
            <li>Provide services in a timely, professional, and reliable manner</li>
            <li>Maintain adequate technical infrastructure and uptime commitments</li>
            <li>Cooperate with QuickZaps on KYC, AML, and fraud prevention measures</li>
            <li>Report any security incidents, breaches, or service disruptions promptly</li>
            <li>Not engage in any activity that may damage QuickZaps&apos; reputation or business interests</li>
          </ul>

          <h2>4. QuickZaps Obligations</h2>
          <p>QuickZaps agrees to:</p>
          <ul>
            <li>Provide access to the QuickZaps platform and necessary integration support</li>
            <li>Process settlements and commissions as per agreed timelines and structures</li>
            <li>Maintain platform security and data protection standards</li>
            <li>Provide training, onboarding support, and documentation as needed</li>
            <li>Communicate policy changes, system updates, and service advisories in a timely manner</li>
          </ul>

          <h2>5. Revenue Sharing & Commissions</h2>
          <p>
            Commission structures, revenue sharing models, and settlement terms are defined in individual service agreements. QuickZaps reserves the right to revise commission structures with prior notice to Partners. Disputes regarding commissions or settlements shall be resolved through the dispute resolution mechanism outlined in the applicable agreement.
          </p>

          <h2>6. Confidentiality</h2>
          <p>
            Both parties agree to maintain strict confidentiality of all proprietary information, business data, customer data, and technical details shared during the course of the partnership. This obligation survives the termination of the agreement. Neither party shall disclose confidential information to third parties without prior written consent, except as required by law.
          </p>

          <h2>7. Data Protection & Privacy</h2>
          <p>
            Partners must handle all personal and transactional data in accordance with QuickZaps&apos; Privacy Policy and applicable data protection laws. Partners shall not use customer data for any purpose other than service delivery as agreed. Any data breach or unauthorized access must be reported to QuickZaps within 24 hours of discovery.
          </p>

          <h2>8. Service Level Agreements (SLAs)</h2>
          <p>
            Where applicable, Partners agree to meet the service level commitments defined in their individual agreements, including uptime guarantees, response times, transaction success rates, and dispute resolution timelines. Failure to meet SLAs may result in penalties, commission adjustments, or termination of the partnership.
          </p>

          <h2>9. Intellectual Property</h2>
          <p>
            All intellectual property, including trademarks, logos, software, APIs, and content, remains the property of the respective party. Partners are granted a limited, non-transferable license to use QuickZaps branding solely for the purpose of the agreed services. Unauthorized use of QuickZaps intellectual property is strictly prohibited.
          </p>

          <h2>10. Indemnification</h2>
          <p>
            Each party agrees to indemnify and hold harmless the other party from any claims, losses, damages, or liabilities arising from a breach of this agreement, negligence, or wilful misconduct. Partners shall indemnify QuickZaps against any losses resulting from service failures, regulatory violations, or fraudulent activities attributable to the Partner.
          </p>

          <h2>11. Termination</h2>
          <p>Either party may terminate the partnership agreement by providing written notice as per the terms of the individual agreement. QuickZaps reserves the right to immediately suspend or terminate a partnership if:</p>
          <ul>
            <li>The Partner breaches any material term of the agreement</li>
            <li>Fraudulent or illegal activity is detected</li>
            <li>Regulatory requirements necessitate discontinuation</li>
            <li>The Partner fails to maintain required licenses or certifications</li>
          </ul>
          <p>Upon termination, all outstanding settlements shall be processed and confidentiality obligations shall continue.</p>

          <h2>12. Dispute Resolution</h2>
          <p>
            Any disputes arising from tie-up service agreements shall first be attempted to be resolved through mutual negotiation. If unresolved, disputes shall be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996, with the seat of arbitration in Noida/Gautam Buddh Nagar, Uttar Pradesh.
          </p>

          <h2>13. Governing Law</h2>
          <p>
            These terms and all tie-up service agreements are governed by the laws of India. Courts in Noida/Gautam Buddh Nagar, Uttar Pradesh shall have exclusive jurisdiction over any legal proceedings.
          </p>

          <h2>14. Amendments</h2>
          <p>
            QuickZaps reserves the right to amend these general terms. Partners will be notified of material changes, and continued use of the platform constitutes acceptance of the updated terms.
          </p>

          <h2>Contact Us</h2>
          <p>
            For partnership inquiries or agreement-related questions, contact us at:<br />
            <strong>Email:</strong> contact@quickzaps.co<br />
            <strong>Phone:</strong> +91 979-995-1484<br />
            <strong>Address:</strong> 929 Bhutani Alphathum, Sector 90, Noida, Uttar Pradesh
          </p>
        </div>
      </section>
    </>
  );
}
