import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quickstart — TAQAT Academy Hosting",
  description: "Deploy your first app on TAQAT Academy Hosting in under 5 minutes.",
};

const steps = [
  {
    n: "01",
    title: "Create your account",
    body: (
      <>
        Sign in at{" "}
        <a href="https://taqat.academy" style={{ color: "#2A63A8" }}>
          taqat.academy
        </a>{" "}
        using your TAQAT SSO credentials. If you don&apos;t have an account, register through your
        group trainer.
      </>
    ),
  },
  {
    n: "02",
    title: "Open your project workroom",
    body: "Navigate to My Projects → your project → Hosting tab. If the Hosting tab isn't visible, ask your trainer to enable it for the group.",
  },
  {
    n: "03",
    title: "Add a deployment",
    body: 'Click "Add app", choose a name (e.g. "API") and a subdomain (e.g. myproject-api → myproject-api.apps.taqat.academy). Select your GitHub repo or paste the URL.',
  },
  {
    n: "04",
    title: "Connect GitHub (one time)",
    body: 'The setup card shows a Deploy Key and a Webhook URL. In your GitHub repo: Settings → Deploy keys (read-only), then Settings → Webhooks (content-type: application/json, event: push). After that, every push to main auto-deploys.',
  },
  {
    n: "05",
    title: "Set environment variables",
    body: 'Open the Environment tab. Add variables one by one, or click "Import .env" to paste/upload your whole .env file — it merges without overwriting.',
  },
  {
    n: "06",
    title: "Add a database (optional)",
    body: "In the Database tab, click Add PostgreSQL or Add MySQL. DATABASE_URL is auto-injected into your app. Migrations run automatically on each deploy for Laravel.",
  },
  {
    n: "07",
    title: "Push & watch it deploy",
    body: "Push any commit to your main branch. Go to the Logs tab to watch the live build. A green LIVE status means your app is running.",
  },
  {
    n: "08",
    title: "Access the terminal or SSH",
    body: (
      <>
        <b>Browser terminal:</b> Click the Terminal tab — a real shell inside your container with
        TAB completion.
        <br />
        <br />
        <b>Native SSH:</b> Paste your public SSH key in the Connection tab, then:
        <br />
        <code
          style={{
            background: "#F3EFE5",
            borderRadius: 6,
            padding: "2px 8px",
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            wordBreak: "break-all",
          }}
        >
          ssh -t appssh@apps.taqat.academy -p 2222 &lt;your-subdomain&gt;
        </code>
      </>
    ),
  },
];

export default function DocsPage() {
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
              bottom: -100,
              insetInlineStart: -60,
              width: 400,
              height: 400,
              background: "radial-gradient(circle,rgba(42,99,168,.4),transparent 64%)",
              filter: "blur(16px)",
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
              [ QUICKSTART ]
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
              Deploy your first app
            </h1>
            <p style={{ color: "#A9BAD0", fontSize: 17, margin: 0, maxWidth: 520 }}>
              From zero to live in under 5 minutes. Follow these steps inside{" "}
              <a href="https://taqat.academy" style={{ color: "#F2A937" }}>
                TAQAT Academy
              </a>
              .
            </p>
          </div>
        </section>

        {/* ── Steps ── */}
        <section style={{ maxWidth: 800, margin: "0 auto", padding: "64px 5vw" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {steps.map((step) => (
              <div key={step.n} style={{ display: "flex", gap: 24 }}>
                <div
                  style={{
                    flexShrink: 0,
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "#F2A937",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "#0A1A2F",
                  }}
                >
                  {step.n}
                </div>
                <div style={{ flex: 1, paddingTop: 8 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 18,
                      color: "#13243B",
                      marginBottom: 8,
                    }}
                  >
                    {step.title}
                  </div>
                  <div style={{ fontSize: 15, color: "#647488", lineHeight: 1.7 }}>{step.body}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ── More detail box ── */}
          <div
            style={{
              marginTop: 56,
              background: "#E8F0FA",
              borderRadius: 16,
              padding: "28px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 17,
                color: "#13243B",
              }}
            >
              Need more detail?
            </div>
            <p style={{ fontSize: 14, color: "#647488", margin: 0, lineHeight: 1.65 }}>
              The in-app guide at{" "}
              <a href="https://academy-guide.apps.taqat.academy" style={{ color: "#2A63A8" }}>
                academy-guide.apps.taqat.academy
              </a>{" "}
              walks through every feature with screenshots, including the database viewer, external
              DB connections, and SSH setup for Windows.
            </p>
            <a
              href="https://academy-guide.apps.taqat.academy"
              style={{
                display: "inline-block",
                background: "#2A63A8",
                color: "#fff",
                borderRadius: 8,
                padding: "10px 20px",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                width: "fit-content",
              }}
            >
              Open trainee guide →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
