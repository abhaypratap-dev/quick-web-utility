interface PageHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  lastUpdated?: string;
}

export default function PageHeader({ label, title, subtitle, lastUpdated }: PageHeaderProps) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, var(--gray-50), var(--primary-light))",
        padding: "80px 0 60px",
        textAlign: "center",
      }}
    >
      <div className="container">
        {lastUpdated && (
          <p style={{ fontSize: 14, color: "var(--gray-500)", marginBottom: 12 }}>
            Last Updated - {lastUpdated}
          </p>
        )}
        {label && <span className="section-label">{label}</span>}
        <h1
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "var(--gray-900)",
            lineHeight: 1.2,
            maxWidth: 700,
            margin: "0 auto 16px",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: 18,
              color: "var(--gray-500)",
              maxWidth: 600,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
