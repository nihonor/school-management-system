export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

async function request<T>(path: string, options: { method?: HttpMethod; body?: any; headers?: Record<string, string> } = {}) {
  const { method = "GET", body, headers = {} } = options
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  })
  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`API ${method} ${path} failed: ${res.status} ${text}`)
  }
  if (res.status === 204) return null as unknown as T
  return (await res.json()) as T
}

export const api = {
  createUser: (payload: { name: string; email: string; role: string; department: string }) =>
    request<{ id: number }>("/api/users/", { method: "POST", body: payload }),

  createAssignment: (payload: { title: string; course: string; due_date?: string }) =>
    request<{ id: number }>("/api/assignments/", { method: "POST", body: payload }),

  approve: (id: number) => request<{ status: string }>(`/api/approvals/${id}/approve/`, { method: "POST" }),
  reject: (id: number) => request<{ status: string }>(`/api/approvals/${id}/reject/`, { method: "POST" }),

  generateReport: () => request<{ id: number; status: string }>("/api/reports/generate/", { method: "POST" }),
}


