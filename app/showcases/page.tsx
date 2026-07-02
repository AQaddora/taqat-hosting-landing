import { fetchShowcases } from "@/lib/showcases";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Showcases — TAQAT Academy Hosting",
  description: "Projects built and deployed by TAQAT trainees on TAQAT Academy Hosting.",
};

export const revalidate = 60;

export default async function ShowcasesPage() {
  const { projects, isLive } = await fetchShowcases();

  return (
    <>
      <Nav />
      <main>
        {/* ── Header ── */}
        <section
          style={{
            background: "#0A1A2F",
            padding: "72px 5vw 48px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -80,
              insetInlineEnd: "5%",
              width: 340,
              height: 340,
              background: "radial-gradient(circle,rgba(242,169,55,.2),transparent 64%)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: ".18em",
                color: "#E7C98A",
                fontWeight: 700,
                marginBottom: 14,
              }}
            >
              [ SHOWCASES ]
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(30px,4vw,52px)",
                color: "#fff",
                margin: "0 0 16px",
                letterSpacing: "-.03em",
              }}
            >
              Projects on TAQAT Hosting
            </h1>
            <p style={{ color: "#A9BAD0", fontSize: 17, margin: 0, maxWidth: 520 }}>
              Real apps built and deployed by TAQAT trainees — on the same platform you&apos;re
              reading about.
            </p>
            {!isLive && (
              <div
                style={{
                  marginTop: 16,
                  background: "rgba(242,169,55,.12)",
                  border: "1px solid rgba(242,169,55,.3)",
                  borderRadius: 8,
                  padding: "10px 16px",
                  color: "#E7C98A",
                  fontSize: 13,
                  display: "inline-block",
                }}
              >
                Showing sample projects · Live showcase data coming soon
              </div>
            )}
          </div>
        </section>

        {/* ── Grid ── */}
        <section style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 5vw" }}>
          {projects.length === 0 && (
            <p style={{ color: "#647488", fontSize: 16 }}>No showcases yet — check back soon.</p>
          )}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {projects.map((p) => (
              <div
                key={p.id}
                style={{
                  background: "#fff",
                  border: "1px solid #EAE3D4",
                  borderRadius: 16,
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: ".1em",
                    color: "#1F9C7F",
                    fontWeight: 700,
                  }}
                >
                  {p.groupName}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 17,
                    color: "#13243B",
                  }}
                >
                  {p.name}
                </div>
                <p style={{ fontSize: 14, color: "#647488", margin: 0, lineHeight: 1.6 }}>
                  {p.description}
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                  {p.links
                    .filter((l) => l.visibility === "PUBLIC")
                    .map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: "#E8F0FA",
                          color: "#2A63A8",
                          borderRadius: 6,
                          padding: "5px 12px",
                          fontSize: 13,
                          fontWeight: 600,
                          textDecoration: "none",
                        }}
                      >
                        {l.title} →
                      </a>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
