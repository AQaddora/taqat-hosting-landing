"use client";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { FeatureCard } from "@/components/feature-card";
import { useLang } from "@/components/lang-context";

const FEATURES = [
  {
    icon: "🔗",
    title: "Connect GitHub & deploy",
    titleAr: "اربط GitHub وانشر",
    desc: "Connect your GitHub repo, add a deploy key and webhook — every push to main auto-deploys in seconds.",
    descAr: "اربط مستودع GitHub الخاص بك، أضف مفتاح النشر والـ Webhook — كل push ينشر تلقائياً.",
  },
  {
    icon: "🧠",
    title: "Auto stack detection",
    titleAr: "اكتشاف تلقائي للتقنية",
    desc: "Nixpacks auto-detects your stack: Laravel, Node/Express, Next.js, Nuxt, ASP.NET, React/Vue/Vite — zero config.",
    descAr: "Nixpacks يكتشف تقنيتك تلقائياً: Laravel، Node، Next.js، Nuxt، ASP.NET، React/Vue/Vite — بدون إعداد.",
  },
  {
    icon: "🔑",
    title: "Env editor + .env import",
    titleAr: "محرر المتغيرات + استيراد .env",
    desc: "Add env vars one by one or paste your whole .env file — it merges, never overwrites unexpectedly.",
    descAr: "أضف المتغيرات يداً بيد أو الصق ملف .env كاملاً — يدمج القيم ولا يحذف شيئاً.",
  },
  {
    icon: "🗄️",
    title: "One-click databases",
    titleAr: "قاعدة بيانات بنقرة واحدة",
    desc: "Add PostgreSQL or MySQL in one click. DATABASE_URL is auto-injected. Browse tables with AI-powered queries.",
    descAr: "أضف PostgreSQL أو MySQL بنقرة واحدة. DATABASE_URL تُضاف تلقائياً. استعرض الجداول باستعلامات ذكاء اصطناعي.",
  },
  {
    icon: "💻",
    title: "In-browser terminal",
    titleAr: "طرفية في المتصفح",
    desc: "A real interactive shell inside your container — run artisan, npm, vim. TAB completes commands and paths.",
    descAr: "طرفية تفاعلية حقيقية داخل الحاوية — شغّل artisan، npm، vim. TAB يكمل الأوامر والمسارات.",
  },
  {
    icon: "🔒",
    title: "Native SSH access",
    titleAr: "SSH من جهازك",
    desc: "Paste your public key and SSH directly: ssh -t appssh@apps.taqat.academy -p 2222 <your-subdomain>.",
    descAr: "الصق مفتاحك العام وتواصل مباشرة: ssh -t appssh@apps.taqat.academy -p 2222 <subdomain>.",
  },
  {
    icon: "📋",
    title: "Live logs",
    titleAr: "سجلات مباشرة",
    desc: "Stream build logs in real time and watch your app's runtime output. If a deploy fails, you see exactly why.",
    descAr: "تابع سجلات البناء مباشرة وراقب مخرجات تشغيل تطبيقك. إذا فشل النشر، تعرف السبب فوراً.",
  },
  {
    icon: "🪝",
    title: "Deploy webhooks",
    titleAr: "Webhooks للنشر",
    desc: "Auto-deploy on every push to main via GitHub Webhooks. Manual redeploy, restart, or rollback always available.",
    descAr: "نشر تلقائي مع كل push عبر GitHub Webhooks. إعادة النشر والتشغيل متاحة دائماً يدوياً.",
  },
  {
    icon: "🌐",
    title: "Custom domains",
    titleAr: "نطاقات مخصصة",
    desc: "Connect your own domain — automatic HTTPS via Let's Encrypt, no extra config needed.",
    descAr: "اربط نطاقك الخاص — HTTPS تلقائي عبر Let's Encrypt بدون إعداد إضافي.",
  },
  {
    icon: "🔍",
    title: "External DB viewer",
    titleAr: "مشاهد قاعدة بيانات خارجي",
    desc: "Enable external access and connect TablePlus, DBeaver, or pgAdmin to your live database.",
    descAr: "فعّل الوصول الخارجي واتصل بـ TablePlus أو DBeaver أو pgAdmin بقاعدة بياناتك.",
  },
];

const STACKS = ["Laravel", "Node/Express", "Next.js", "Nuxt", "ASP.NET", "React", "Vue", "Vite"];

export default function Home() {
  const { lang, t } = useLang();

  return (
    <>
      <Nav />
      <main>
        {/* ── Hero ── */}
        <section
          style={{
            background: "#0A1A2F",
            padding: "100px 5vw 80px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: -120,
              insetInlineStart: -40,
              width: 520,
              height: 520,
              background: "radial-gradient(circle,rgba(42,99,168,.5),transparent 64%)",
              filter: "blur(18px)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -90,
              insetInlineEnd: "10%",
              width: 360,
              height: 360,
              background: "radial-gradient(circle,rgba(242,169,55,.24),transparent 64%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "relative",
              maxWidth: 900,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: ".2em",
                color: "#E7C98A",
                marginBottom: 20,
              }}
            >
              {t("[ TAQAT ACADEMY HOSTING ]", "[ استضافة أكاديمية تقات ]")}
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(34px,5vw,64px)",
                lineHeight: 1.08,
                letterSpacing: "-.03em",
                color: "#fff",
                margin: "0 0 24px",
              }}
            >
              {t(
                <>Host your project on <span style={{ color: "#F2A937" }}>TAQAT Academy</span></>,
                <>استضف مشروعك على <span style={{ color: "#F2A937" }}>أكاديمية تقات</span></>
              )}
            </h1>
            <p
              style={{
                fontSize: "clamp(16px,1.8vw,20px)",
                lineHeight: 1.65,
                color: "#A9BAD0",
                margin: "0 auto 40px",
                maxWidth: 580,
              }}
            >
              {t(
                "Deploy full-stack apps in minutes. Auto-detect your stack, one-click databases, real in-browser terminal, native SSH — all free for TAQAT trainees.",
                "انشر تطبيقات full-stack في دقائق. اكتشاف تلقائي للتقنية، قواعد بيانات بنقرة، طرفية في المتصفح، SSH أصلي — مجاناً لمتدربي تقات."
              )}
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="https://taqat.academy"
                style={{
                  background: "#F2A937",
                  color: "#0A1A2F",
                  borderRadius: 10,
                  padding: "14px 28px",
                  fontSize: 16,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                {t("Start on TAQAT Academy", "ابدأ على أكاديمية تقات")}
              </a>
              <a
                href="https://sso.taqat.work"
                style={{
                  background: "rgba(255,255,255,.1)",
                  color: "#fff",
                  borderRadius: 10,
                  padding: "14px 28px",
                  fontSize: 16,
                  fontWeight: 700,
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,.15)",
                }}
              >
                {t("Sign in with TAQAT SSO", "تسجيل الدخول عبر TAQAT SSO")}
              </a>
            </div>
          </div>
        </section>

        {/* ── Stack badges ── */}
        <section style={{ background: "#F3EFE5", padding: "24px 5vw", textAlign: "center" }}>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "center",
              flexWrap: "wrap",
              maxWidth: 1280,
              margin: "0 auto",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#647488",
                letterSpacing: ".05em",
                marginInlineEnd: 8,
              }}
            >
              {t("Supports:", "يدعم:")}
            </span>
            {STACKS.map((s) => (
              <span
                key={s}
                style={{
                  background: "#fff",
                  border: "1px solid #EAE3D4",
                  borderRadius: 8,
                  padding: "5px 14px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#2A63A8",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* ── Features grid ── */}
        <section style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 5vw" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(28px,3.4vw,42px)",
                lineHeight: 1.12,
                letterSpacing: "-.02em",
                color: "#13243B",
                margin: "0 0 12px",
              }}
            >
              {t("Everything you need to ship", "كل ما تحتاجه للنشر")}
            </h2>
            <p style={{ fontSize: 17, color: "#647488", margin: 0 }}>
              {t(
                "A complete platform — from first commit to live URL.",
                "منصة متكاملة — من أول commit إلى رابط مباشر."
              )}
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} lang={lang} />
            ))}
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section
          style={{
            background: "#0A1A2F",
            padding: "80px 5vw",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(28px,3.6vw,46px)",
              color: "#fff",
              margin: "0 0 20px",
              letterSpacing: "-.02em",
            }}
          >
            {t(
              <>Ready to deploy? <span style={{ color: "#F2A937" }}>It&apos;s free.</span></>,
              <>جاهز للنشر؟ <span style={{ color: "#F2A937" }}>مجاناً.</span></>
            )}
          </h2>
          <p style={{ color: "#A9BAD0", fontSize: 17, margin: "0 0 36px" }}>
            {t(
              "Log into your TAQAT Academy account and open the Hosting tab in any project.",
              "سجّل دخولك إلى أكاديمية تقات وافتح تبويب الاستضافة في أي مشروع."
            )}
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://taqat.academy"
              style={{
                background: "#F2A937",
                color: "#0A1A2F",
                borderRadius: 10,
                padding: "14px 28px",
                fontSize: 16,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {t("Go to TAQAT Academy", "انتقل إلى أكاديمية تقات")}
            </a>
            <a
              href="https://brightgaza.org"
              style={{
                background: "rgba(255,255,255,.1)",
                color: "#fff",
                borderRadius: 10,
                padding: "14px 28px",
                fontSize: 16,
                fontWeight: 700,
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,.15)",
              }}
            >
              {t("BrightGaza", "برايت غزة")}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
