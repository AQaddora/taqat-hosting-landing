type FeatureCardProps = {
  icon: string;
  title: string;
  titleAr: string;
  desc: string;
  descAr: string;
  lang: "en" | "ar";
};

export function FeatureCard({ icon, title, titleAr, desc, descAr, lang }: FeatureCardProps) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #EAE3D4",
        borderRadius: 16,
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ fontSize: 28 }}>{icon}</div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 16,
          color: "#13243B",
          lineHeight: 1.3,
        }}
      >
        {lang === "ar" ? titleAr : title}
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.65, color: "#647488" }}>
        {lang === "ar" ? descAr : desc}
      </div>
    </div>
  );
}
