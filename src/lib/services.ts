import {
  Send,
  Receipt,
  Smartphone,
  Plane,
  ShieldCheck,
  Monitor,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  /** Short copy used on the homepage cards. */
  short: string;
  /** Long copy used on the services page. */
  desc: string;
  points: string[];
  ideal: string;
  href: string;
}

export const services: Service[] = [
  {
    slug: "domestic-money-transfer",
    icon: Send,
    title: "Domestic Money Transfer",
    tagline: "Send Money Anywhere in India",
    short:
      "Let your customers send money instantly to any bank account across India — you become their trusted bank partner.",
    desc: "Let your customers send money instantly to any bank account across India. Whether they're helping family or paying bills, you become their trusted bank partner — no need for them to stand in long queues.",
    points: [
      "Instant transfer to any bank account in India",
      "IMPS and NEFT settlement",
      "Instant confirmation receipt for the customer",
      "Commission earned on every transfer",
    ],
    ideal:
      "Shops serving migrant workers, families sending money home, and daily wage earners.",
    href: "/services#domestic-money-transfer",
  },
  {
    slug: "bill-payments",
    icon: Receipt,
    title: "Quick Bill Payment",
    tagline: "Electricity, LIC Premiums & More",
    short:
      "Accept bill payments for electricity, water, LPG gas, and broadband via BBPS with 100+ billers.",
    desc: "Accept bill payments for electricity, water, LPG gas, broadband, LIC insurance premiums, and other utilities instantly via BBPS. Save your customers time and earn on every payment.",
    points: [
      "100+ billers integrated via BBPS",
      "LIC and insurance premium payment support",
      "Electricity, water, gas, and broadband bills",
      "Commission earned on every bill payment",
    ],
    ideal: "Busy households, elderly customers, and people without digital access.",
    href: "/services#bill-payments",
  },
  {
    slug: "recharge",
    icon: Smartphone,
    title: "Mobile & DTH Recharge",
    tagline: "Prepaid & Postpaid, Instantly",
    short:
      "Recharge any mobile or DTH service instantly — prepaid or postpaid — and keep your customers connected.",
    desc: "Recharge any mobile or DTH service instantly. Whether it's prepaid or postpaid, help your customers stay connected with ease.",
    points: [
      "All major telecom operators supported",
      "Prepaid recharge and postpaid bill payment",
      "DTH recharge for every major provider",
      "Instant confirmation on every recharge",
    ],
    ideal: "Mobile shops, kirana stores, and any counter with regular walk-in customers.",
    href: "/services#recharge",
  },
  {
    slug: "travel",
    icon: Plane,
    title: "Travel Bookings",
    tagline: "Tickets, Hotels & Holiday Packages",
    short:
      "Book train tickets, flights, and hotels quickly — turn your shop into a full-service travel agency.",
    desc: "Book train tickets, flights, buses, and hotels quickly and easily. Provide your customers with a seamless travel experience — all from the comfort of your store.",
    points: [
      "IRCTC train tickets, bus & flight bookings",
      "Hotel reservations across India and abroad",
      "Curated holiday packages for families and groups",
      "Attractive commission on every booking",
    ],
    ideal:
      "Travel agents, retailers in towns and villages, and anyone serving frequent travellers.",
    href: "/services#travel",
  },
  {
    slug: "financial-services",
    icon: ShieldCheck,
    title: "Insurance & Financial Services",
    tagline: "Loans, Insurance & Protection",
    short:
      "Help customers buy life, health, and motor insurance, and access loans — with paperless onboarding.",
    desc: "Help customers buy life, health, and motor insurance with ease, and facilitate personal, business, and home loans. Offer peace of mind and protection through trusted plans, right at your retail outlet.",
    points: [
      "Life, health, and motor insurance from top insurers",
      "Personal, business, and home loan facilitation",
      "Instant policy generation and documentation",
      "Training and support from QuickZaps experts",
    ],
    ideal:
      "Families, drivers, and small business owners looking for financial products.",
    href: "/services#financial-services",
  },
  {
    slug: "erp",
    icon: Monitor,
    title: "ERP Solutions",
    tagline: "Education, Medical & Accounting Software",
    short:
      "Tailored ERP software for education, medical, and accounting — helping businesses digitize and improve efficiency.",
    desc: "We offer tailored ERP software solutions for education institutions, medical practices, and accounting firms — helping businesses digitize operations and improve efficiency.",
    points: [
      "School & college management systems",
      "Clinic and hospital management software",
      "GST-compliant accounting and invoicing tools",
      "Cloud-based, accessible from any device",
    ],
    ideal: "Schools, colleges, hospitals, clinics, CA firms, and SMBs.",
    href: "/services#erp",
  },
];
