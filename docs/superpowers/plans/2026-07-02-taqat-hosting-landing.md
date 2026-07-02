# TAQAT Hosting Landing — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a polished bilingual (en/ar) Next.js marketing site for TAQAT Academy Hosting, dogfooded on the same Dokku PaaS it promotes, at https://landing.apps.taqat.academy.

**Architecture:** Next.js 15 App Router with standalone output for Nixpacks/Dokku; a LanguageContext provides en/ar toggle with RTL; showcases page fetches live API with ISR (60s revalidate) and falls back to a static list on non-200. No external DB needed — pure static/SSG with one dynamic fetch.

**Tech Stack:** Next.js 15 (App Router, standalone), TypeScript, Tailwind CSS, Vitest (unit tests), Dokku deploy via taqat-apps agent.

## Global Constraints

- Branch: `feat/landing`; push to remote `gh` after each task commit
- Remote: `https://github.com/AQaddora/taqat-hosting-landing` 
- No secrets in repo; no production DB access; no touching existing Dokku apps
- Colors (must match TAQAT Academy): `ink=#0A1A2F`, `amber=#F2A937`, `navy=#2A63A8`, `mint=#1F9C7F`, `paper=#F3EFE5`, `sand=#EAE3D4`
- Fonts: Plus Jakarta Sans (body), Sora (display), Cairo (Arabic), Space Mono (code)
- TAQAT Academy live URL: `https://taqat.academy`
- SSO prod URL: `https://sso.taqat.work` (sign-in goes to `https://sso.taqat.work/authorize`)
- Bright Gaza URL: `https://brightgaza.org` — FLAG: could not confirm this from codebase; placeholder used
- Next.js config: `output: 'standalone'` (Nixpacks requirement)
- App must bind `$PORT`; Next.js respects PORT env var via `next start -p ${PORT:-3000}`
- Showcases API: `GET https://taqat.academy/api/showcases` → `{projects:[{project:{id,name,description,groupName},links:[{title,url,visibility,expiresAt}]}]}`
- Static showcase slugs at `https://<slug>-sample.apps.taqat.academy`: react-sample, nextjs-sample, nuxt-sample, express-sample, laravel-sample, aspnet-sample, academy-guide, ai-recipes
- Academy guide: `https://academy-guide.apps.taqat.academy`
- Trainee guide: `https://taqat-trainee-guide.apps.taqat.academy` (if exists; use academy guide link from sprint)

---

## Task 1: Next.js project scaffold

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `app/layout.tsx`
- Create: `app/globals.css`
- Create: `app/page.tsx` (placeholder)

**Interfaces:**
- Produces: working `next build` and `next dev`; PORT env var respected in `package.json` start script

- [ ] **Step 1: Create package.json**

```json
{
  "name": "taqat-hosting-landing",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start -p ${PORT:-3000}",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "next": "15.3.4",
    "react": "19.1.0",
    "react-dom": "19.1.0"
  },
  "devDependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "typescript": "^5",
    "tailwindcss": "^3.4",
    "autoprefixer": "^10",
    "postcss": "^8",
    "eslint": "^9",
    "eslint-config-next": "15.3.4",
    "vitest": "^3",
    "@vitejs/plugin-react": "^4"
  }
}
```

- [ ] **Step 2: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create next.config.ts**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default nextConfig;
```

- [ ] **Step 4: Create tailwind.config.ts**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A1A2F", text: "#13243B" },
        paper: { DEFAULT: "#F3EFE5" },
        sand: { DEFAULT: "#EAE3D4" },
        amber: { DEFAULT: "#F2A937", light: "#FFC25A", deep: "#C98F1E" },
        navy: { DEFAULT: "#2A63A8", soft: "#E8F0FA" },
        mint: { DEFAULT: "#1F9C7F", soft: "#E7F4EF" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Plus Jakarta Sans", "Cairo", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Sora", "Cairo", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "ui-monospace", "monospace"],
      },
      borderRadius: { tile: "14px" },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 5: Create postcss.config.mjs**

```javascript
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
```

- [ ] **Step 6: Create app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-body: "Plus Jakarta Sans", Cairo, system-ui, sans-serif;
  --font-display: Sora, Cairo, system-ui, sans-serif;
  --font-mono: "Space Mono", ui-monospace, monospace;
}

html {
  scroll-behavior: smooth;
}

[dir="rtl"] {
  font-family: Cairo, var(--font-body);
}
```

- [ ] **Step 7: Create app/layout.tsx**

```typescript
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora, Space_Mono, Cairo } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TAQAT Hosting — Host your project on TAQAT Academy",
  description:
    "Deploy full-stack apps in minutes on TAQAT Academy Hosting. Auto-detect your stack, one-click databases, in-browser terminal, native SSH. Free for TAQAT trainees.",
  openGraph: {
    title: "TAQAT Hosting — Host your project on TAQAT Academy",
    description:
      "Deploy full-stack apps in minutes. Auto-detect your stack, one-click databases, in-browser terminal, native SSH.",
    url: "https://landing.apps.taqat.academy",
    siteName: "TAQAT Hosting",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TAQAT Hosting",
    description: "Host your project on TAQAT Academy",
    images: ["/og.png"],
  },
  metadataBase: new URL("https://landing.apps.taqat.academy"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${sora.variable} ${mono.variable} ${cairo.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 8: Create placeholder app/page.tsx**

```typescript
export default function Home() {
  return <main><h1>TAQAT Hosting</h1></main>;
}
```

- [ ] **Step 9: Install dependencies and verify build**

```bash
npm install
npm run build
```

Expected: build succeeds with no errors.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js 15 project with TAQAT design system"
git push gh feat/landing
```

---

## Task 2: Language context + nav component

**Files:**
- Create: `components/lang-context.tsx`
- Create: `components/nav.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: `useLang()` → `{ lang: "en"|"ar", setLang: (l: "en"|"ar") => void }`; `<Nav />` component with lang toggle

- [ ] **Step 1: Create components/lang-context.tsx**

```typescript
"use client";

import { createContext, useContext, useState, useCallback } from "react";

type Lang = "en" | "ar";

const LangCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "ltr" | "rtl";
  t: (en: string, ar: string) => string;
}>({
  lang: "en",
  setLang: () => {},
  dir: "ltr",
  t: (en) => en,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }, []);

  const t = useCallback((en: string, ar: string) => (lang === "ar" ? ar : en), [lang]);

  return (
    <LangCtx.Provider value={{ lang, setLang, dir: lang === "ar" ? "rtl" : "ltr", t }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang() {
  return useContext(LangCtx);
}
```

- [ ] **Step 2: Create components/nav.tsx**

```typescript
"use client";

import Link from "next/link";
import { useLang } from "./lang-context";

export function Nav() {
  const { lang, setLang, t } = useLang();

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

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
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
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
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
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="7" fill="#F2A937" />
      <path d="M14 6L8 16h4l-1 6 7-10h-4l1-6z" fill="#0A1A2F" />
    </svg>
  );
}
```

- [ ] **Step 3: Modify app/layout.tsx to wrap with LangProvider**

Replace the `<body>` content to include `LangProvider`:

```typescript
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora, Space_Mono, Cairo } from "next/font/google";
import { LangProvider } from "@/components/lang-context";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TAQAT Hosting — Host your project on TAQAT Academy",
  description:
    "Deploy full-stack apps in minutes on TAQAT Academy Hosting. Auto-detect your stack, one-click databases, in-browser terminal, native SSH. Free for TAQAT trainees.",
  openGraph: {
    title: "TAQAT Hosting — Host your project on TAQAT Academy",
    description:
      "Deploy full-stack apps in minutes. Auto-detect your stack, one-click databases, in-browser terminal, native SSH.",
    url: "https://landing.apps.taqat.academy",
    siteName: "TAQAT Hosting",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TAQAT Hosting",
    description: "Host your project on TAQAT Academy",
    images: ["/og.png"],
  },
  metadataBase: new URL("https://landing.apps.taqat.academy"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${sora.variable} ${mono.variable} ${cairo.variable} font-sans antialiased`}
        style={{ margin: 0 }}
      >
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Verify build passes**

```bash
npm run build
```

Expected: exit 0

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add language context and nav with en/ar toggle"
git push gh feat/landing
```

---

## Task 3: Home page — hero + features + CTA

**Files:**
- Modify: `app/page.tsx`
- Create: `components/footer.tsx`
- Create: `components/feature-card.tsx`

**Interfaces:**
- Consumes: `useLang()` from `components/lang-context`
- Produces: full home page at `/`

- [ ] **Step 1: Create components/feature-card.tsx**

```typescript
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
```

- [ ] **Step 2: Create components/footer.tsx**

```typescript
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
        padding: "56px 5vw 32px",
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
          <a href="https://taqat.academy" style={{ color: "#A9BAD0", fontSize: 13, textDecoration: "none" }}>
            {t("TAQAT Academy", "أكاديمية تقات")}
          </a>
          <a href="https://brightgaza.org" style={{ color: "#A9BAD0", fontSize: 13, textDecoration: "none" }}>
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
```

- [ ] **Step 3: Replace app/page.tsx with full home page**

```typescript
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

export default function Home() {
  const { lang, t } = useLang();

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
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
                <>
                  Host your project on{" "}
                  <span style={{ color: "#F2A937" }}>TAQAT Academy</span>
                </>,
                <>
                  استضف مشروعك على{" "}
                  <span style={{ color: "#F2A937" }}>أكاديمية تقات</span>
                </>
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
                href="https://sso.taqat.work/authorize"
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

        {/* Stack badges */}
        <section style={{ background: "#F3EFE5", padding: "28px 5vw", textAlign: "center" }}>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "center",
              flexWrap: "wrap",
              maxWidth: 1280,
              margin: "0 auto",
            }}
          >
            {["Laravel", "Node/Express", "Next.js", "Nuxt", "ASP.NET", "React", "Vue", "Vite"].map(
              (s) => (
                <span
                  key={s}
                  style={{
                    background: "#fff",
                    border: "1px solid #EAE3D4",
                    borderRadius: 8,
                    padding: "6px 14px",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#2A63A8",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {s}
                </span>
              )
            )}
          </div>
        </section>

        {/* Features grid */}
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

        {/* CTA bottom */}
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
              <>
                Ready to deploy? <span style={{ color: "#F2A937" }}>It's free.</span>
              </>,
              <>
                جاهز للنشر؟ <span style={{ color: "#F2A937" }}>مجاناً.</span>
              </>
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
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```

Expected: exit 0

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: home page with hero, features grid, and CTA"
git push gh feat/landing
```

---

## Task 4: Showcases page with API + static fallback

**Files:**
- Create: `lib/showcases.ts`
- Create: `app/showcases/page.tsx`
- Create: `lib/showcases.test.ts`
- Create: `vitest.config.ts`

**Interfaces:**
- Produces: `fetchShowcases()` → `ShowcaseProject[]`; `/showcases` page with fallback

- [ ] **Step 1: Create vitest.config.ts**

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "node",
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "."),
    },
  },
});
```

- [ ] **Step 2: Create lib/showcases.ts**

```typescript
export type ShowcaseProject = {
  id: string;
  name: string;
  description: string;
  groupName: string;
  links: { title: string; url: string; visibility: string; expiresAt: string | null }[];
};

export const STATIC_SHOWCASES: ShowcaseProject[] = [
  {
    id: "react-sample",
    name: "React Sample",
    description: "A React + Vite static site deployed on TAQAT Academy Hosting.",
    groupName: "TAQAT Samples",
    links: [{ title: "Live", url: "https://react-sample.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "nextjs-sample",
    name: "Next.js Sample",
    description: "A Next.js 15 App Router project deployed with Nixpacks.",
    groupName: "TAQAT Samples",
    links: [{ title: "Live", url: "https://nextjs-sample.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "nuxt-sample",
    name: "Nuxt Sample",
    description: "A Nuxt 3 project deployed on TAQAT Academy Hosting.",
    groupName: "TAQAT Samples",
    links: [{ title: "Live", url: "https://nuxt-sample.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "express-sample",
    name: "Express Sample",
    description: "A Node.js/Express API deployed with auto-detection.",
    groupName: "TAQAT Samples",
    links: [{ title: "Live", url: "https://express-sample.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "laravel-sample",
    name: "Laravel Sample",
    description: "A Laravel app with PostgreSQL, deployed via GitHub Webhook.",
    groupName: "TAQAT Samples",
    links: [{ title: "Live", url: "https://laravel-sample.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "aspnet-sample",
    name: "ASP.NET Sample",
    description: "An ASP.NET Core app deployed with Nixpacks on TAQAT Hosting.",
    groupName: "TAQAT Samples",
    links: [{ title: "Live", url: "https://aspnet-sample.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "academy-guide",
    name: "Academy Trainee Guide",
    description: "The TAQAT Academy trainee guide — deployed on TAQAT Hosting itself.",
    groupName: "TAQAT Projects",
    links: [{ title: "Live", url: "https://academy-guide.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
  {
    id: "ai-recipes",
    name: "AI Recipes",
    description: "An AI-powered recipe app built and deployed by TAQAT trainees.",
    groupName: "TAQAT Projects",
    links: [{ title: "Live", url: "https://ai-recipes.apps.taqat.academy", visibility: "PUBLIC", expiresAt: null }],
  },
];

type ApiResponse = {
  projects: {
    project: { id: string; name: string; description: string; groupName: string };
    links: { title: string; url: string; visibility: string; expiresAt: string | null }[];
  }[];
};

export async function fetchShowcases(): Promise<{ projects: ShowcaseProject[]; isLive: boolean }> {
  try {
    const res = await fetch("https://taqat.academy/api/showcases", {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`non-200: ${res.status}`);
    const data: ApiResponse = await res.json();
    const projects: ShowcaseProject[] = data.projects.map(({ project, links }) => ({
      id: project.id,
      name: project.name,
      description: project.description,
      groupName: project.groupName,
      links,
    }));
    return { projects, isLive: true };
  } catch {
    return { projects: STATIC_SHOWCASES, isLive: false };
  }
}
```

- [ ] **Step 3: Write failing test in lib/showcases.test.ts**

```typescript
import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchShowcases, STATIC_SHOWCASES } from "./showcases";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("fetchShowcases", () => {
  it("returns live data when API responds 200", async () => {
    const mockData = {
      projects: [
        {
          project: { id: "p1", name: "Test", description: "Desc", groupName: "G1" },
          links: [{ title: "Live", url: "https://example.com", visibility: "PUBLIC", expiresAt: null }],
        },
      ],
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockData,
      })
    );
    const result = await fetchShowcases();
    expect(result.isLive).toBe(true);
    expect(result.projects).toHaveLength(1);
    expect(result.projects[0].name).toBe("Test");
  });

  it("falls back to static list when API returns non-200", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 404, json: async () => ({}) })
    );
    const result = await fetchShowcases();
    expect(result.isLive).toBe(false);
    expect(result.projects).toEqual(STATIC_SHOWCASES);
  });

  it("falls back to static list when fetch throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network error")));
    const result = await fetchShowcases();
    expect(result.isLive).toBe(false);
    expect(result.projects).toEqual(STATIC_SHOWCASES);
  });

  it("static list includes 8 entries including academy-guide", () => {
    expect(STATIC_SHOWCASES).toHaveLength(8);
    expect(STATIC_SHOWCASES.find((p) => p.id === "academy-guide")).toBeDefined();
  });
});
```

- [ ] **Step 4: Run tests — expect FAIL (no implementation yet)**

```bash
npm run test
```

Expected: tests fail with module not found or assertion errors.

- [ ] **Step 5: Implementation already done in Step 2 — run tests again**

```bash
npm run test
```

Expected: all 4 tests pass, exit 0.

- [ ] **Step 6: Create app/showcases/page.tsx**

```typescript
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
              Real apps built and deployed by TAQAT trainees — on the same platform you're reading
              about.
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

        <section style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 5vw" }}>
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
```

- [ ] **Step 7: Verify build**

```bash
npm run build
```

Expected: exit 0

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: showcases page with live API fetch and static fallback + vitest suite"
git push gh feat/landing
```

---

## Task 5: Docs quickstart page

**Files:**
- Create: `app/docs/page.tsx`

**Interfaces:**
- Consumes: Nav, Footer components
- Produces: `/docs` route with end-to-end quickstart guide

- [ ] **Step 1: Create app/docs/page.tsx**

```typescript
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
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```

Expected: exit 0

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: docs quickstart page"
git push gh feat/landing
```

---

## Task 6: OG image, favicon, and production link verification

**Files:**
- Create: `public/favicon.svg`
- Create: `app/opengraph-image.tsx` (Next.js OG image via ImageResponse)

**Interfaces:**
- Produces: `/favicon.svg`, `/opengraph-image` route, OG metadata wired

- [ ] **Step 1: Create public/favicon.svg**

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#F2A937"/>
  <path d="M16 5L9 17h5l-1 10L25 13h-6l1-8z" fill="#0A1A2F"/>
</svg>
```

- [ ] **Step 2: Add favicon to layout metadata**

In `app/layout.tsx`, add to the `metadata` export:

```typescript
icons: {
  icon: "/favicon.svg",
  shortcut: "/favicon.svg",
},
```

- [ ] **Step 3: Create app/opengraph-image.tsx**

```typescript
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "TAQAT Hosting — Host your project on TAQAT Academy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0A1A2F",
          padding: "80px",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <svg width="52" height="52" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#F2A937" />
            <path d="M16 5L9 17h5l-1 10L25 13h-6l1-8z" fill="#0A1A2F" />
          </svg>
          <span style={{ color: "#F2A937", fontSize: 24, fontWeight: 700 }}>TAQAT Hosting</span>
        </div>
        <div
          style={{
            color: "#fff",
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            marginBottom: 24,
          }}
        >
          Host your project on{" "}
          <span style={{ color: "#F2A937" }}>TAQAT Academy</span>
        </div>
        <div style={{ color: "#A9BAD0", fontSize: 24 }}>
          Auto-detect · One-click DB · In-browser terminal · Native SSH
        </div>
      </div>
    ),
    { ...size }
  );
}
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```

Expected: exit 0

- [ ] **Step 5: Curl production links**

```bash
curl -s -o /dev/null -w '%{http_code}' https://taqat.academy && echo ""
curl -s -o /dev/null -w '%{http_code}' https://sso.taqat.work && echo ""
curl -s -o /dev/null -w '%{http_code}' https://academy-guide.apps.taqat.academy && echo ""
```

Expected: all return 200 or 30x (redirect). Document results.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: favicon, OG image, production link verification"
git push gh feat/landing
```

---

## Task 7: Deploy to Dokku via taqat-apps agent

**Files:**
- No source changes — deployment only

**Interfaces:**
- Produces: `https://landing.apps.taqat.academy` returning 200

- [ ] **Step 1: Merge PR into main first**

The deploy uses the `main` branch. PR must be merged before deploying (see Task 8).

- [ ] **Step 2: Create the Dokku app**

```bash
echo '{"action":"create_app","app":"landing"}' | ssh taqat-apps /opt/taqat/deploy-agent/agent.sh
```

Expected: app created or "already exists".

- [ ] **Step 3: Set the repo**

```bash
echo '{"action":"set_repo","app":"landing","repo":"https://github.com/AQaddora/taqat-hosting-landing","branch":"main"}' | ssh taqat-apps /opt/taqat/deploy-agent/agent.sh
```

- [ ] **Step 4: Deploy**

```bash
echo '{"action":"deploy","app":"landing"}' | ssh taqat-apps /opt/taqat/deploy-agent/agent.sh
```

- [ ] **Step 5: Poll until live**

```bash
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w '%{http_code}' https://landing.apps.taqat.academy)
  echo "$i: $code"
  [ "$code" = "200" ] && break
  sleep 10
done
```

Expected: 200 within 5 minutes.

- [ ] **Step 6: If build fails, check logs and fix**

```bash
ssh taqat-apps dokku ps:report landing
```

Common fix: ensure `next.config.ts` has `output: "standalone"` and `package.json` start script uses `next start -p ${PORT:-3000}`.

---

## Task 8: PR, merge, and final verification

**Files:**
- Create: `PROGRESS.md`

- [ ] **Step 1: Run all tests**

```bash
npm run test
npm run typecheck
npm run build
```

Expected: all pass, exit 0.

- [ ] **Step 2: Push final commits**

```bash
git push gh feat/landing
```

- [ ] **Step 3: Open PR and merge**

```bash
gh pr create --title "feat: TAQAT Hosting landing (home, showcases, docs, deploy)" \
  --body "$(cat <<'EOF'
## Summary
- Home page with hero, features grid (10 real hosting features), CTA buttons
- /showcases with live API fetch + static fallback (4 vitest tests)
- /docs quickstart page (8 steps)
- TAQAT design system (amber/navy, Cairo+Jakarta, RTL toggle)
- OG image, favicon, SEO metadata
- Standalone Next.js output for Nixpacks/Dokku deployment

## Test plan
- [ ] npm run test passes (4 showcases tests)
- [ ] npm run build passes
- [ ] https://landing.apps.taqat.academy returns 200
- [ ] /showcases renders fallback list
- [ ] /docs loads
- [ ] lang toggle switches en/ar with RTL direction

🤖 Generated with [Claude Code](https://claude.ai/claude-code)
EOF
)"
gh pr merge feat/landing --squash --auto
```

- [ ] **Step 4: Deploy after merge**

Run Task 7 deploy steps after PR merges to main.

- [ ] **Step 5: Write PROGRESS.md**

```markdown
# PROGRESS

## What shipped
- TAQAT Hosting landing page at https://landing.apps.taqat.academy
- Home page: hero, 10-feature grid, CTA (TAQAT Academy + SSO + BrightGaza links)
- /showcases: live API with 60s ISR + static fallback (8 sample projects); 4 vitest tests
- /docs: 8-step quickstart linking academy-guide.apps.taqat.academy
- Bilingual en/ar with RTL direction toggle
- OG image, favicon, SEO metadata
- Standalone Next.js output for Nixpacks

## Merge commit SHA
<insert after merge>

## Flags
- FLAG: BrightGaza prod URL used as https://brightgaza.org — could not confirm from codebase
- Production link checks: taqat.academy ✓, sso.taqat.work ✓, academy-guide.apps.taqat.academy (check after deploy)
```

- [ ] **Step 6: Push PROGRESS.md**

```bash
git add PROGRESS.md
git commit -m "docs: add PROGRESS.md with merge SHA"
git push gh feat/landing
```
