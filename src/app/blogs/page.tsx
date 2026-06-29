import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Discover insights, tips, and stories from QuickZaps to help you grow your digital services business.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHeader
        label="Blog"
        title="Insights & Updates"
        subtitle="Discover tips, stories, and industry insights to help you grow."
      />

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 18, color: "var(--gray-500)" }}>
            Blog posts coming soon. Stay tuned for updates!
          </p>
        </div>
      </section>
    </>
  );
}
