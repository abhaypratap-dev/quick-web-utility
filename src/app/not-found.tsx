import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        padding: "48px 24px",
      }}
    >
      <div>
        <p
          style={{
            fontSize: 80,
            fontWeight: 800,
            color: "var(--primary)",
            lineHeight: 1,
            marginBottom: 12,
          }}
        >
          404
        </p>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "var(--gray-900)",
            marginBottom: 12,
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "var(--gray-500)",
            marginBottom: 32,
            maxWidth: 400,
            margin: "0 auto 32px",
          }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-primary">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    </section>
  );
}
