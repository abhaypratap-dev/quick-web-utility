import Link from "next/link";
import {
  Zap,
  ArrowRight,
  Receipt,
  Smartphone,
  Plane,
  Shield,
  Clock,
  BadgeCheck,
  Banknote,
  Headphones,
  Building2,
  Star,
  ChevronDown,
  Monitor,
} from "lucide-react";

const services = [
  {
    icon: <Smartphone size={32} color="var(--primary)" />,
    title: "Quick Recharge Trade",
    desc: "India's No.1 Secured Platform for Buy & Sell Mobile & DTH Operator Stock. RESTful APIs for fastest response.",
    href: "/quick-recharge-trade",
    highlight: true,
  },
  {
    icon: <Plane size={32} color="var(--primary)" />,
    title: "Travel",
    desc: "Book train tickets, flights, hotels, and holiday packages. Turn your shop into a full-service travel agency.",
    href: "/services",
  },
  {
    icon: <Monitor size={32} color="var(--primary)" />,
    title: "ERP Solutions",
    desc: "Tailored software for education, medical, and accounting — helping businesses digitize and improve efficiency.",
    href: "/services",
  },
  {
    icon: <Banknote size={32} color="var(--primary)" />,
    title: "Financial Services",
    desc: "Facilitate loans, insurance, and other financial products with paperless onboarding and instant processing.",
    href: "/services",
  },
  {
    icon: <Receipt size={32} color="var(--primary)" />,
    title: "Quick Bill Payment",
    desc: "Accept electricity, LIC premium, water, gas, and broadband bill payments via BBPS with 100+ billers.",
    href: "/services",
  },
];

const features = [
  { icon: <Banknote size={24} />, text: "Zero Investment, High Earning Opportunity" },
  { icon: <Clock size={24} />, text: "Instant Settlements, No Waiting Time" },
  { icon: <BadgeCheck size={24} />, text: "Attractive Commission on Every Transaction" },
  { icon: <Shield size={24} />, text: "Secure & Trusted Digital Platform" },
  { icon: <Building2 size={24} />, text: "Over 100+ Billers & Banks" },
  { icon: <Headphones size={24} />, text: "24×7 Customer Support" },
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
    text: "Customer ke liye har suvidha milti hai – cash deposit, withdraw, aur light bill sab QuickZaps se ho jaata hai.",
  },
  {
    name: "Pooja Verma",
    text: "Pehle sirf silai ka kaam karti thi, ab QuickZaps ke saath bill payments aur money transfer bhi karti hoon. Ghar se hi kamai ho rahi hai!",
  },
];

const faqs = [
  {
    q: "What is QuickZaps and how does it work?",
    a: "QuickZaps is a digital services platform that lets retailers, distributors, and individuals offer services like bill payments, recharges, insurance, and travel bookings. You earn a commission on every transaction.",
  },
  {
    q: "Do I need to invest money to start?",
    a: "No. There is zero investment required. All you need is a smartphone (or computer) and an internet connection to get started.",
  },
  {
    q: "What kind of services can I provide with QuickZaps?",
    a: "You can offer utility bill payments, mobile & DTH recharges, travel bookings, insurance services, and more — all from your shop or even from home.",
  },
  {
    q: "How do I earn money with QuickZaps?",
    a: "You earn attractive commissions on every transaction your customers make through QuickZaps. Distributors also earn a percentage from their retailers' transactions.",
  },
  {
    q: "Is QuickZaps safe and reliable?",
    a: "Yes. QuickZaps is a secure and trusted digital platform, integrated with 100+ banks and billers. We provide 24×7 customer support.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #f0f9ff 100%)",
          padding: "100px 0 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="container"
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "white",
              border: "1px solid var(--gray-200)",
              borderRadius: 50,
              padding: "6px 16px",
              fontSize: 14,
              color: "var(--gray-600)",
              marginBottom: 24,
            }}
          >
            <Star size={14} color="var(--primary)" fill="var(--primary)" />
            Chosen by 10,000+ Merchants
          </div>
          <h1
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: "var(--gray-900)",
              lineHeight: 1.15,
              maxWidth: 700,
              margin: "0 auto 20px",
            }}
          >
            Banking, Bill Payments & More{" "}
            <span className="gradient-text">All From Your Counter</span>
          </h1>
          <p
            style={{
              fontSize: 20,
              color: "var(--gray-500)",
              maxWidth: 550,
              margin: "0 auto 36px",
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

      {/* Recharge Exchange Highlight */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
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
              background: "rgba(255,255,255,0.15)",
              borderRadius: 50,
              padding: "6px 16px",
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 20,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            <Zap size={14} /> Featured Product
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 12 }}>
            Quick Recharge Trade
          </h2>
          <p style={{ fontSize: 18, opacity: 0.9, maxWidth: 550, margin: "0 auto 28px", lineHeight: 1.6 }}>
            India&apos;s No.1 Secured Platform for Buy &amp; Sell Mobile &amp; DTH Operator Stock. 24x7 support, RESTful APIs, and the fastest response times in the industry.
          </p>
          <Link
            href="/quick-recharge-trade"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 32px",
              background: "white",
              color: "var(--primary-dark)",
              borderRadius: 50,
              fontWeight: 600,
              fontSize: 16,
              textDecoration: "none",
            }}
          >
            Explore Quick Recharge Trade <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ background: "var(--gray-50)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Our Services</span>
            <h2 className="section-title">
              Everything Your Business Needs
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="card"
                style={{
                  textAlign: "center",
                  textDecoration: "none",
                  border: s.highlight ? "2px solid var(--primary)" : "1px solid var(--gray-200)",
                  position: "relative",
                }}
              >
                {s.highlight && (
                  <span
                    style={{
                      position: "absolute",
                      top: -10,
                      right: 16,
                      background: "var(--primary)",
                      color: "white",
                      padding: "2px 12px",
                      borderRadius: 12,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    FEATURED
                  </span>
                )}
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: "var(--primary-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  {s.icon}
                </div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "var(--gray-900)",
                    marginBottom: 10,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--gray-500)", lineHeight: 1.6 }}>
                  {s.desc}
                </p>
              </Link>
            ))}
          </div>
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
                  padding: "20px 24px",
                  background: "var(--gray-50)",
                  borderRadius: 12,
                  border: "1px solid var(--gray-200)",
                }}
              >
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

      {/* How It Works */}
      <section className="section" style={{ background: "var(--gray-50)" }}>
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
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                title: "Distributor",
                desc: "Already working with retailers? Add QuickZaps to your distribution model and earn every time someone in your network provides a digital service. No stock, no logistics — just pure profit.",
                ideal: "Telecom Agents | FMCG Distributors | Pharma Reps | Channel Managers",
                color: "#3b82f6",
              },
              {
                title: "Retailer",
                desc: "Offer essential digital services like bill payments and recharges directly from your shop. With QuickZaps, your store becomes a trusted service hub — no extra investment required.",
                ideal: "Kirana Stores | Mobile Recharge Shops | Pharmacies | Travel Agents",
                color: "var(--primary)",
              },
              {
                title: "Individual",
                desc: "Don't own a shop? No problem. With just a smartphone and the QuickZaps app, you can offer financial services from home. Empower your community and build a steady income.",
                ideal: "Drivers | Freelancers | Self-Help Group Members | Society Workers",
                color: "#22c55e",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="card"
                style={{
                  borderTop: `4px solid ${item.color}`,
                  textAlign: "left",
                }}
              >
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "var(--gray-900)",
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
                    marginBottom: 20,
                  }}
                >
                  {item.desc}
                </p>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--gray-400)",
                    fontStyle: "italic",
                  }}
                >
                  <strong style={{ color: "var(--gray-600)" }}>Ideal for:</strong>{" "}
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
              <div
                key={t.name}
                className="card"
                style={{ position: "relative" }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    marginBottom: 12,
                  }}
                >
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={16}
                      color="var(--primary)"
                      fill="var(--primary)"
                    />
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 15,
                    color: "var(--gray-600)",
                    lineHeight: 1.7,
                    marginBottom: 16,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <p style={{ fontWeight: 600, color: "var(--gray-800)", fontSize: 15 }}>
                  {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "var(--gray-50)" }}>
        <div className="container" style={{ maxWidth: 720 }}>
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
                  borderRadius: 12,
                  border: "1px solid var(--gray-200)",
                  overflow: "hidden",
                }}
              >
                <summary
                  style={{
                    padding: "20px 24px",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "var(--gray-800)",
                    cursor: "pointer",
                    listStyle: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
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
                    fontWeight: 600,
                    color: "var(--gray-900)",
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
