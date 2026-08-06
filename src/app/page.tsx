import Link from "next/link";
import {
  Zap,
  ArrowRight,
  Shield,
  Clock,
  BadgeCheck,
  Banknote,
  Headphones,
  Building2,
  Star,
  ChevronDown,
} from "lucide-react";
import { services, featuredService } from "@/lib/services";

const features = [
  { icon: <Banknote size={22} />, text: "Zero Investment, High Earning Opportunity" },
  { icon: <Clock size={22} />, text: "Instant Settlements, No Waiting Time" },
  { icon: <BadgeCheck size={22} />, text: "Attractive Commission on Every Transaction" },
  { icon: <Shield size={22} />, text: "Secure & Trusted Digital Platform" },
  { icon: <Building2 size={22} />, text: "Over 100+ Billers & Banks" },
  { icon: <Headphones size={22} />, text: "24×7 Customer Support" },
];

const personas = [
  {
    title: "Distributor",
    desc: "Already working with retailers? Add QuickZaps to your distribution model and earn every time someone in your network provides a digital service. No stock, no logistics — just pure profit from every transaction across your chain.",
    bullets: [
      "Earn a % from every retailer's transaction",
      "No physical goods or warehousing required",
      "Scale your income without extra overhead",
    ],
    idealLabel: "Ideal for",
    ideal: "Telecom Agents | FMCG Distributors | Pharma Reps | Retail Consultants | Channel Managers",
    color: "var(--navy)",
  },
  {
    title: "Retailer",
    desc: "Offer essential digital services like money transfer, Aadhaar withdrawals, bill payments, and recharges directly from your shop. With QuickZaps, your store becomes a trusted service hub for your community — no extra investment required.",
    bullets: [
      "Serve your local customers with convenience",
      "Earn commissions on every transaction",
      "No working capital or inventory needed",
    ],
    idealLabel: "Perfect for",
    ideal: "Kirana Stores | Mobile Recharge Shops | Pharmacies | Travel Agents | Tailors | Hardware Stores",
    color: "var(--primary)",
  },
  {
    title: "Individuals",
    desc: "Don't own a shop? No problem. With just a smartphone and the QuickZaps app, you can offer financial services from home or your existing micro-business. Empower your community and build a steady income stream on your terms.",
    bullets: [
      "Work from home or your local group",
      "Start with zero investment",
      "Earn from every service you offer",
    ],
    idealLabel: "Great for",
    ideal: "Drivers | Society Workers | Freelancers | Self-Help Group Members | Griha Udyog Workers",
    color: "var(--primary-soft)",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    text: "QuickZaps ne meri dukaan ko bank bana diya! Ab log mujhe paisa bhejne aur nikaalne aate hain. Roz ka income bhi badh gaya hai.",
  },
  {
    name: "Devendra Yadav",
    text: "Jab se QuickZaps lagaya hai, daily footfall badh gaya. Customer bank jaane ki jagah yahan hi kaam karwa lete hain.",
  },
  {
    name: "Meena Kumari",
    text: "Beauty service ke saath financial service bhi add ki. Ab log mere parlour ko multipurpose dukaan bolte hain!",
  },
  {
    name: "Sanjay Patil",
    text: "Ek choti si kirane ki dukaan se ab main digital seva bhi de raha hoon. Log mujhe digital dost bolte hain ab!",
  },
  {
    name: "Mohammad Irfan",
    text: "Customer ke liye har suvidha milti hai – cash deposit, withdraw, aur light bill sab QuickZaps se ho jaata hai. Sabse asaan app hai.",
  },
  {
    name: "Pooja Verma",
    text: "Pehle sirf silai ka kaam karti thi, ab QuickZaps ke saath bill payments aur money transfer bhi karti hoon. Ghar se hi kamai ho rahi hai!",
  },
];

const faqs = [
  {
    q: "What is QuickZaps and how does it work?",
    a: "QuickZaps is a digital services platform that lets retailers, distributors, and individuals offer services like AEPS, money transfers, bill payments, recharges, insurance, and travel bookings. You earn a commission on every transaction made through your account.",
  },
  {
    q: "Do I need to invest money to start?",
    a: "No. There is zero investment required. All you need is a smartphone (or computer) and an internet connection to get started.",
  },
  {
    q: "What is AEPS and do I need a special device?",
    a: "AEPS (Aadhaar Enabled Payment System) lets your customers withdraw cash, check their balance, and transfer funds using just their Aadhaar number and fingerprint — no ATM card needed. You will need a certified biometric fingerprint scanner, which we help you source and set up.",
  },
  {
    q: "What kind of services can I provide with QuickZaps?",
    a: "You can offer AEPS and Aadhaar-enabled withdrawals, domestic money transfer, cash deposit & withdrawal, Mini ATM, utility bill payments, mobile & DTH recharges, travel bookings, and insurance services — all from your shop or even from home.",
  },
  {
    q: "How do I earn money with QuickZaps?",
    a: "You earn attractive commissions on every transaction your customers make through QuickZaps. Distributors also earn a percentage from their retailers' transactions, helping you scale your income.",
  },
  {
    q: "Is QuickZaps safe and reliable?",
    a: "Yes. QuickZaps is a secure and trusted digital platform, integrated with 100+ banks and billers. We also provide 24×7 customer support to help you and your customers anytime.",
  },
];

/** One card in the scrolling service strip. */
function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;
  return (
    <Link
      href={service.href}
      style={{
        display: "flex",
        flexDirection: "column",
        width: 320,
        flexShrink: 0,
        padding: 28,
        background: "white",
        borderRadius: "var(--radius)",
        border: service.featured
          ? "1.5px solid var(--primary)"
          : "1px solid var(--gray-200)",
        textDecoration: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
        <div className="icon-badge" style={{ width: 48, height: 48, borderRadius: 12 }}>
          <Icon size={24} />
        </div>
        {service.featured && (
          <span
            style={{
              background: "var(--primary)",
              color: "white",
              padding: "3px 10px",
              borderRadius: 12,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 0.8,
            }}
          >
            FEATURED
          </span>
        )}
      </div>
      <h3
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: "var(--gray-900)",
          marginBottom: 8,
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          fontSize: 14,
          color: "var(--gray-500)",
          lineHeight: 1.65,
          marginBottom: 18,
          flex: 1,
        }}
      >
        {service.short}
      </p>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 14,
          fontWeight: 600,
          color: "var(--primary)",
        }}
      >
        Know More <ArrowRight size={15} />
      </span>
    </Link>
  );
}

/** Duplicated track so the CSS translate loops seamlessly. */
function ServiceMarquee({ items, reverse }: { items: typeof services; reverse?: boolean }) {
  return (
    <div className={`marquee${reverse ? " marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <div className="marquee-track" key={copy} aria-hidden={copy === 1}>
          {items.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const rowOne = services.slice(0, 5);
  const rowTwo = services.slice(5);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          background:
            "linear-gradient(170deg, var(--primary-bg) 0%, #ffffff 55%, var(--cream) 100%)",
          padding: "104px 0 88px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="container"
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div className="pill" style={{ marginBottom: 26 }}>
            <Star size={14} color="var(--primary)" fill="var(--primary)" />
            Chosen by 10,000+ Merchants
          </div>
          <h1
            style={{
              fontSize: 58,
              fontWeight: 700,
              color: "var(--navy)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 760,
              margin: "0 auto 22px",
            }}
          >
            Banking, Bill Payments &amp; More{" "}
            <span className="gradient-text">All From Your Counter</span>
          </h1>
          <p
            style={{
              fontSize: 20,
              color: "var(--gray-500)",
              maxWidth: 560,
              margin: "0 auto 38px",
              lineHeight: 1.6,
            }}
          >
            Turn your store into a one-stop digital service center and earn more
            with every transaction.
          </p>
          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/contact-us" className="btn-primary">
              Become an Agent <ArrowRight size={18} />
            </Link>
            <Link
              href="https://play.google.com/store/apps/details?id=com.india.quickzaps"
              target="_blank"
              className="btn-secondary"
            >
              Download App <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services marquee */}
      <section className="section" style={{ background: "var(--primary-bg)" }}>
        <div className="container" style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Everything Your Counter Needs</h2>
          <p className="section-subtitle">
            From Aadhaar-enabled withdrawals to travel bookings — one platform,
            every service your community asks for.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <ServiceMarquee items={rowOne} />
          <ServiceMarquee items={rowTwo} reverse />
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <Link href="/services" className="btn-secondary">
            View All Services <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Featured product */}
      <section
        className="section"
        style={{
          background:
            "linear-gradient(135deg, var(--primary-dark), var(--primary) 70%)",
          color: "white",
          textAlign: "center",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.16)",
              borderRadius: 50,
              padding: "7px 18px",
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 22,
              textTransform: "uppercase",
              letterSpacing: 1.2,
            }}
          >
            <Zap size={14} /> Featured Product
          </div>
          <h2
            style={{
              fontSize: 40,
              fontWeight: 700,
              marginBottom: 14,
              letterSpacing: "-0.02em",
            }}
          >
            {featuredService.title}
          </h2>
          <p
            style={{
              fontSize: 18,
              opacity: 0.92,
              maxWidth: 620,
              margin: "0 auto 30px",
              lineHeight: 1.65,
            }}
          >
            India&apos;s No.1 Secured Platform for Buy &amp; Sell Mobile &amp; DTH
            Operator Stock. 24x7 support, RESTful APIs, and the fastest response
            times in the industry.
          </p>
          <Link href={featuredService.href} className="btn-invert">
            Explore Quick Recharge Trade <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Features</span>
            <h2 className="section-title">Why Work With Us</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {features.map((f) => (
              <div
                key={f.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "22px 24px",
                  background: "var(--primary-bg)",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--primary-light)",
                }}
              >
                <div className="icon-badge" style={{ width: 46, height: 46, borderRadius: 12 }}>
                  {f.icon}
                </div>
                <span style={{ fontWeight: 500, color: "var(--gray-700)", fontSize: 15 }}>
                  {f.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">How it works</span>
            <h2 className="section-title">
              Seamless Journey to Achieve Your Goals
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {personas.map((item) => (
              <div
                key={item.title}
                className="card"
                style={{ borderTop: `4px solid ${item.color}`, textAlign: "left" }}
              >
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: 12,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "var(--gray-500)",
                    lineHeight: 1.7,
                    marginBottom: 18,
                  }}
                >
                  {item.desc}
                </p>
                <ul style={{ listStyle: "none", marginBottom: 20 }}>
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: "flex",
                        gap: 10,
                        fontSize: 14,
                        color: "var(--gray-600)",
                        marginBottom: 8,
                      }}
                    >
                      <BadgeCheck
                        size={16}
                        color="var(--primary)"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
                <p style={{ fontSize: 13, color: "var(--gray-400)", lineHeight: 1.6 }}>
                  <strong style={{ color: "var(--gray-600)" }}>
                    {item.idealLabel}:
                  </strong>{" "}
                  {item.ideal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">Inspiring Stories of Our Clients</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {testimonials.map((t) => (
              <div key={t.name} className="card">
                <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} color="var(--primary)" fill="var(--primary)" />
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 15,
                    color: "var(--gray-600)",
                    lineHeight: 1.7,
                    marginBottom: 16,
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <p style={{ fontWeight: 600, color: "var(--navy)", fontSize: 15 }}>
                  {t.name}
                </p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/reviews" className="btn-secondary">
              See All Reviews <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "var(--primary-bg)" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Got Questions?</span>
            <h2 className="section-title">We&apos;ve Got Answers!</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map((faq) => (
              <details
                key={faq.q}
                style={{
                  background: "white",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--gray-200)",
                  overflow: "hidden",
                }}
              >
                <summary
                  style={{
                    padding: "20px 24px",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "var(--navy)",
                    cursor: "pointer",
                    listStyle: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  {faq.q}
                  <ChevronDown size={18} color="var(--gray-400)" style={{ flexShrink: 0 }} />
                </summary>
                <div
                  style={{
                    padding: "0 24px 20px",
                    fontSize: 15,
                    color: "var(--gray-500)",
                    lineHeight: 1.7,
                  }}
                >
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
          <p
            style={{
              textAlign: "center",
              marginTop: 32,
              fontSize: 15,
              color: "var(--gray-500)",
            }}
          >
            Feel free to mail us for any enquiries:{" "}
            <a
              href="mailto:info@quickzaps.in"
              style={{ color: "var(--primary)", fontWeight: 600 }}
            >
              info@quickzaps.in
            </a>
          </p>
        </div>
      </section>

      {/* Resources */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Resources</span>
            <h2 className="section-title">
              Valuable Resources to Multiply Your Growth
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {[
              {
                title: "Blogs",
                desc: "Discover insights, tips, and stories on various topics to keep you updated",
                href: "/blogs",
              },
              {
                title: "Careers",
                desc: "Join our team and discover what makes us a great place to work!",
                href: "/careers",
              },
              {
                title: "Reviews",
                desc: "Read what our clients are saying about their experiences with us!",
                href: "/reviews",
              },
            ].map((r) => (
              <Link
                key={r.title}
                href={r.href}
                className="card"
                style={{ textDecoration: "none", display: "block" }}
              >
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "var(--navy)",
                    marginBottom: 8,
                  }}
                >
                  {r.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--gray-500)", lineHeight: 1.6 }}>
                  {r.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
