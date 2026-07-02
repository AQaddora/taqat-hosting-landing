"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./lang-context";

export function Nav() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const langToggleEnabled = pathname === "/";

  return (
    <nav
      style={{
        background: "#0A1A2F",
        borderBottom: "1px solid rgba(255,255,255,.07)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 5vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 60,
        }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <TaqatLogo />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 16,
              color: "#fff",
              letterSpacing: "-.02em",
            }}
          >
            {t("Hosting", "الاستضافة")}
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <Link
            href="/showcases"
            style={{ color: "#A9BAD0", fontSize: 14, textDecoration: "none", fontWeight: 500 }}
          >
            {t("Showcases", "المشاريع")}
          </Link>
          <Link
            href="/docs"
            style={{ color: "#A9BAD0", fontSize: 14, textDecoration: "none", fontWeight: 500 }}
          >
            {t("Docs", "التوثيق")}
          </Link>
          {langToggleEnabled && (
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
              style={{
                background: "rgba(255,255,255,.08)",
                border: "none",
                borderRadius: 8,
                padding: "5px 12px",
                color: "#E7C98A",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {lang === "en" ? "عربي" : "EN"}
            </button>
          )}
          <a
            href="https://taqat.academy"
            style={{
              background: "#F2A937",
              color: "#0A1A2F",
              borderRadius: 8,
              padding: "7px 16px",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            {t("Get started", "ابدأ الآن")}
          </a>
        </div>
      </div>
    </nav>
  );
}

function TaqatLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="#F2A937" />
      <path d="M14 6L8 16h4l-1 6 7-10h-4l1-6z" fill="#0A1A2F" />
    </svg>
  );
}
