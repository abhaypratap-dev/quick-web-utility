import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how QuickZaps collects, uses and protects your data for bill payments, recharges and more.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        lastUpdated="01 Jan, 2026"
        title="Privacy Policy"
      />

      <section className="section">
        <div className="policy-content container">
          <p>
            QuickZaps Business Solution Private Limited (&quot;<strong>QuickZaps</strong>&quot;, &quot;<strong>Company</strong>&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) recognizes the importance of maintaining the privacy, confidentiality, integrity, and security of personal and transactional information of all users who access our website, mobile applications, and services. This Privacy Policy describes how we collect, use, store, process, share, and protect your information when you interact with our digital platforms.
          </p>
          <p>By accessing or using our website, applications, or services, you consent to the collection and use of information in accordance with this Privacy Policy.</p>

          <h2>1. Our Commitment to Data Protection</h2>
          <p>
            User trust and data security form a fundamental part of our service offerings. We are committed to protecting user information against unauthorized access, misuse, loss, alteration, or disclosure. Our systems, procedures, and internal controls are designed to meet evolving industry security standards and regulatory requirements applicable to digital financial services.
          </p>

          <h2>2. Information We Collect</h2>
          <h3>A. Personal Identification Information</h3>
          <ul>
            <li>Full name</li>
            <li>Mobile number</li>
            <li>Email address</li>
            <li>Residential or business address</li>
            <li>Date of birth (where required)</li>
            <li>Identity proof and KYC documentation (such as Aadhaar, PAN, or other government-issued IDs, where applicable)</li>
          </ul>

          <h3>B. Account & Registration Information</h3>
          <ul>
            <li>Login credentials</li>
            <li>Device identification details</li>
            <li>Location data (where required for transaction validation)</li>
            <li>Business details (for retailers, distributors, or partners)</li>
          </ul>

          <h3>C. Transactional Information</h3>
          <ul>
            <li>Transaction ID</li>
            <li>Payment amount</li>
            <li>Service type (bill payment, recharge, etc.)</li>
            <li>Time and date of transaction</li>
            <li>Commission and settlement records</li>
          </ul>

          <h3>D. Technical & Usage Information</h3>
          <ul>
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Device type and operating system</li>
            <li>Pages visited and time spent</li>
            <li>App crash logs and system activity</li>
          </ul>

          <h3>E. Communication Data</h3>
          <ul>
            <li>Support tickets</li>
            <li>Emails and customer service interactions</li>
            <li>Feedback and complaint submissions</li>
          </ul>

          <h2>3. Use of Information</h2>
          <p>We use the collected information for purposes including, but not limited to:</p>
          <ul>
            <li>Providing and maintaining our services</li>
            <li>Processing payments and settlements</li>
            <li>Verifying identity and conducting KYC checks</li>
            <li>Fraud detection and prevention</li>
            <li>Monitoring system performance and security</li>
            <li>Improving user experience and service quality</li>
            <li>Sending service-related notifications and alerts</li>
            <li>Complying with legal and regulatory obligations</li>
          </ul>
          <p>We do not sell, rent, or lease personal data or transaction history to any third party for commercial marketing purposes.</p>

          <h2>4. Sharing and Disclosure of Information</h2>
          <p>We may share user information only in limited and necessary circumstances:</p>
          <ul>
            <li>With banks, financial institutions, and payment partners for transaction processing</li>
            <li>With regulatory authorities, law enforcement, or government agencies when required by law</li>
            <li>With service providers assisting in hosting, analytics, communication, or technology infrastructure</li>
            <li>With fraud prevention agencies for risk management</li>
          </ul>

          <h2>5. Cookies and Tracking Technologies</h2>
          <p>Our website may use cookies, web beacons, and similar tracking technologies to enhance performance, remember preferences, and analyze user behavior. Users may disable cookies via browser settings; however, certain website features may not function properly without them.</p>

          <h2>6. Data Security Measures</h2>
          <ul>
            <li>Data encryption</li>
            <li>Secure servers and firewalls</li>
            <li>Multi-layer authentication controls</li>
            <li>Restricted internal access to sensitive data</li>
            <li>Regular security audits and monitoring</li>
          </ul>
          <p>While we strive to protect information, no system can guarantee absolute security.</p>

          <h2>7. Data Retention</h2>
          <p>We retain personal and transactional information as long as necessary to provide services, meet legal, regulatory, tax, and audit requirements, and prevent fraud and misuse. After the retention period, data may be securely deleted or anonymized.</p>

          <h2>8. User Rights</h2>
          <p>Subject to legal requirements, users may request to:</p>
          <ul>
            <li>Access their personal information</li>
            <li>Correct inaccurate data</li>
            <li>Request account deletion</li>
            <li>Withdraw consent where applicable</li>
          </ul>
          <p>Requests can be made via our official support channels.</p>

          <h2>9. Third-Party Websites</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of such external sites.</p>

          <h2>10. Children&apos;s Privacy</h2>
          <p>Our services are intended only for individuals above 18 years of age. We do not knowingly collect data from minors.</p>

          <h2>11. Legal Disclosure</h2>
          <p>We may disclose user information if required to comply with legal processes, enforce our terms, or protect rights, property, or safety of the Company, users, or the public.</p>

          <h2>12. Policy Updates</h2>
          <p>We reserve the right to modify this Privacy Policy at any time. Updates will be posted on this page with a revised effective date.</p>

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
