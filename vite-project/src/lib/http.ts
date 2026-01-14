import { BACKEND_URL } from "./env";

export class HttpError extends Error {
  constructor(
    message: string,
    status: number,
    details?: unknown
  ) {
    super(message);
  }
}

async function parseJsonSafe(res: Response): Promise<any> {
  const text = await res.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch { return text; }
}

async function request<T>(path: string, options: RequestInit): Promise<T> {
  const url = `${BACKEND_URL}${path}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });

  const body = await parseJsonSafe(res);

  if (!res.ok) {
    const msg = (body && typeof body === "object" && "message" in body)
      ? String((body as any).message)
      : `HTTP Error ${res.status}`;
    throw new HttpError(msg, res.status, body);
  }

  return body as T;
}

export function get<T>(path: string): Promise<T> {
  return request<T>(path, { method: "GET" });
}

export function post<T>(path: string, data?: unknown): Promise<T> {
  return request<T>(path, {
    method: "POST",
    body: data === undefined ? undefined : JSON.stringify(data),
  });
}
