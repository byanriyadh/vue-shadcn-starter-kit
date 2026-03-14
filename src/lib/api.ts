import { env } from "@/config/env";
import { useAuthStore } from "@/features/auth/stores/auth";

type FetchOptions = {
  query?: Record<string, any>;
  method?: string;
  body?: any;
  headers?: Record<string, string>;
};

type ApiError = {
  status: number;
  message?: string;
  errors?: Record<string, string>;
};

export function getAccessToken(): string | null {
  return localStorage.getItem("access_token");
}

export async function apiFetch<T>(
  url: string,
  options: FetchOptions = {},
): Promise<T> {
  const { query, method = "GET", body, headers } = options;
  const authStore = useAuthStore();

  const qs = query ? "?" + new URLSearchParams(query as any).toString() : "";
  const token = authStore.token || getAccessToken();

  const isDemo = true;
  const demoMappings: Record<string, string> = {
    "/users": "/data/users.json",
    "/products": "/data/products.json",
    "/categories": "/data/categories.json",
    "/roles": "/data/roles.json",
    "/permissions": "/data/permissions.json",
    "/widget/users": "/data/widget-users.json",
  };

  let fetchUrl: string = `${env.VITE_API_URL}${url}${qs}`;

  if (isDemo) {
    if (url.match(/\/categories\/.*\/children/)) {
      fetchUrl = "/data/category-children.json";
    } else {
      const mappingKey = Object.keys(demoMappings).find(
        (key) => url === key || url.startsWith(key),
      );
      if (mappingKey) {
        fetchUrl = demoMappings[mappingKey] as string;
      }
    }
  }

  try {
    const res = await fetch(fetchUrl, {
      method: isDemo && fetchUrl.startsWith("/data/") ? "GET" : method,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    let data = await res.json().catch(() => null);

    if (
      isDemo &&
      fetchUrl.startsWith("/data/") &&
      data &&
      Array.isArray(data.data)
    ) {
      const page = parseInt(options.query?.page) || 1;
      const limit = parseInt(options.query?.limit) || 10;
      const start = (page - 1) * limit;
      const total = data.total ?? data.data.length;

      data = {
        ...data,
        data: data.data.slice(start, start + limit),
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit),
      };
    }

    return data as T;
  } catch (error: any) {
    if (error?.status) throw error;

    throw {
      status: 500,
      message: error.message || "Network Error",
    } satisfies ApiError;
  }
}
