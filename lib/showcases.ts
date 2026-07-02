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
