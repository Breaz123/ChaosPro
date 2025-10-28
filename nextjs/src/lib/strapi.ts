const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || process.env.STRAPI_URL || "http://localhost:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;

export async function strapiFetch<T>(path: string, init: RequestInit = {}) {
  const res = await fetch(`${STRAPI_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
      ...(init.headers || {})
    },
    cache: "no-store"
  });
  if (!res.ok) throw new Error(`Strapi error ${res.status}`);
  return res.json() as Promise<T>;
}

// Centralized Strapi fetch helper for server components

const DEFAULT_STRAPI_URL = "http://localhost:1337";

function getStrapiBaseUrl(): string {
	return process.env.NEXT_PUBLIC_STRAPI_URL || DEFAULT_STRAPI_URL;
}

export type StrapiListResponse<T> = {
	data: Array<{
		id: number;
		attributes: T;
	}>;
	meta?: unknown;
};

export type StrapiSingleResponse<T> = {
	data: {
		id: number;
		attributes: T;
	} | null;
	meta?: unknown;
};

export async function strapiFetch<T = unknown>(path: string, init?: RequestInit): Promise<T> {
	const baseUrl = getStrapiBaseUrl();
	const url = `${baseUrl}${path}`;

	const headers: HeadersInit = {
		"Content-Type": "application/json",
		...(init?.headers || {}),
	};

	// Optional public token support (e.g., Strapi API Token with read-only permissions)
	const token = process.env.NEXT_PUBLIC_STRAPI_TOKEN;
	if (token) {
		(headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
	}

	const res = await fetch(url, {
		...init,
		headers,
		// Revalidate periodically to keep content fresh without SSR on every request
		next: { revalidate: 60 },
	});

	if (!res.ok) {
		throw new Error(`Strapi request failed: ${res.status} ${res.statusText}`);
	}

	return (await res.json()) as T;
}

// Domain types
export type ArticleAttributes = {
	title: string;
	slug: string;
	excerpt?: string | null;
	content?: string | null;
	publishedAt?: string;
};

export type ArticleEntity = {
	id: number;
	attributes: ArticleAttributes;
};

export async function getArticles(): Promise<ArticleEntity[]> {
	try {
		const res = await strapiFetch<StrapiListResponse<ArticleAttributes>>(
			"/api/articles?sort=publishedAt:desc&fields=title,slug,excerpt,publishedAt"
		);
		return res.data.map((item) => ({ id: item.id, attributes: item.attributes }));
	} catch {
		// If Strapi not running yet, return empty to keep page working
		return [];
	}
}
