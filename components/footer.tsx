"use client";

import Link from "next/link";
import { useLang } from "./lang-context";

export function Footer() {
  const { t } = useLang();
  return (
    <footer
      style={{
        background: "#0A1A2F",
        color: "#fff",
        padding: "40px 5vw 32px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          flexWrap: "wrap",
          borderTop: "1px solid rgba(255,255,255,.08)",
          paddingTop: 28,
        }}
      >
        <span style={{ fontSize: 13, color: "#7F92AC" }}>
          © {new Date().getFullYear()} TAQAT Academy · BrightGaza
        </span>
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          <a
            href="https://taqat.academy"
            style={{ color: "#A9BAD0", fontSize: 13, textDecoration: "none" }}
          >
            {t("TAQAT Academy", "أكاديمية تقات")}
          </a>
          <a
            href="https://taqat-gaza.com"
            style={{ color: "#A9BAD0", fontSize: 13, textDecoration: "none" }}
          >
            {t("BrightGaza", "برايت غزة")}
          </a>
          <Link href="/showcases" style={{ color: "#A9BAD0", fontSize: 13, textDecoration: "none" }}>
            {t("Showcases", "المشاريع")}
          </Link>
          <Link href="/docs" style={{ color: "#A9BAD0", fontSize: 13, textDecoration: "none" }}>
            {t("Docs", "التوثيق")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
