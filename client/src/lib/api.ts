import {
  fallbackFaqs,
  fallbackProjects,
  fallbackServices,
} from "./fallback-data";
import type {
  ApiItemResponse,
  ApiListResponse,
  Faq,
  Project,
  ServicePackage,
} from "./types";

// Server-side calls run in the Next.js function, where Vercel injects the
// `API_URL` service binding pointing at the private `server` service.
// NEXT_PUBLIC_API_URL / localhost remain as local-development fallbacks.
const API_URL = (
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000"
).replace(/\/+$/, "");

async function getCollection<T>(
  path: string,
  fallback: T[],
): Promise<T[]> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(2_500),
    });

    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }

    const payload = (await response.json()) as ApiListResponse<T>;

    if (!Array.isArray(payload.data)) {
      throw new Error("Unexpected API response shape");
    }

    return payload.data;
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        `[inside-code] ${path} unavailable, using editorial fallback data.`,
        error instanceof Error ? error.message : error,
      );
    }
    return fallback;
  }
}

export async function getProjects(): Promise<Project[]> {
  return getCollection<Project>("/api/projects", fallbackProjects);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  try {
    const response = await fetch(
      `${API_URL}/api/projects/${encodeURIComponent(slug)}`,
      {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(2_500),
      },
    );

    if (response.ok) {
      const payload = (await response.json()) as ApiItemResponse<Project>;
      if (payload.data) return payload.data;
    }
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        `[inside-code] /api/projects/${slug} unavailable, using fallback data.`,
        error instanceof Error ? error.message : error,
      );
    }
  }

  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}

export async function getFaqs(category?: string): Promise<Faq[]> {
  const path = category
    ? `/api/faqs?category=${encodeURIComponent(category)}`
    : "/api/faqs";

  const remoteFaqs = await getCollection<Faq>(path, fallbackFaqs);
  const faqs = remoteFaqs.length > 0 ? remoteFaqs : fallbackFaqs;

  if (!category) return faqs;

  return faqs.filter(
    (faq) => faq.category.toLowerCase() === category.toLowerCase(),
  );
}

export async function getServices(): Promise<ServicePackage[]> {
  return getCollection<ServicePackage>(
    "/api/services",
    fallbackServices,
  );
}
