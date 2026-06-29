import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Read what our clients are saying about their experiences with QuickZaps.",
};

const reviews = [
  { name: "Rajesh Kumar", text: "QuickZaps ne meri dukaan ko bank bana diya! Ab log mujhe paisa bhejne aur nikaalne aate hain. Roz ka income bhi badh gaya hai." },
  { name: "Devendra Yadav", text: "Jab se QuickZaps lagaya hai, daily footfall badh gaya. Customer bank jaane ki jagah yahan hi kaam karwa lete hain." },
  { name: "Meena Kumari", text: "Beauty service ke saath financial service bhi add ki. Ab log mere parlour ko multipurpose dukaan bolte hain!" },
  { name: "Sanjay Patil", text: "Ek choti si kirane ki dukaan se ab main digital seva bhi de raha hoon. Log mujhe digital dost bolte hain ab!" },
  { name: "Mohammad Irfan", text: "Customer ke liye har suvidha milti hai – cash deposit, withdraw, aur light bill sab QuickZaps se ho jaata hai. Sabse asaan app hai." },
  { name: "Pooja Verma", text: "Pehle sirf silai ka kaam karti thi, ab QuickZaps ke saath bill payments bhi karti hoon. Ghar se hi kamai ho rahi hai!" },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHeader label="Reviews" title="What Our Clients Say" subtitle="Real stories from real merchants across India." />

      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {reviews.map((r) => (
              <div key={r.name} className="card">
                <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} color="var(--primary)" fill="var(--primary)" />
                  ))}
                </div>
                <p style={{ fontSize: 15, color: "var(--gray-600)", lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <p style={{ fontWeight: 600, color: "var(--gray-800)", fontSize: 15 }}>{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
