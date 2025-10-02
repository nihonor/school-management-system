export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

let authToken: string | null = null

export function setAuthToken(token: string | null) {
  authToken = token
}

async function request<T>(path: string, options: { method?: HttpMethod; body?: any; headers?: Record<string, string> } = {}) {
  const { method = "GET", body, headers = {} } = options
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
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
  login: (payload: { username: string; password: string }) =>
    request<{ access: string; refresh: string; user: any }>("/api/auth/jwt/create/", { method: "POST", body: payload }),

  createUser: (payload: { name: string; email: string; role: string; department: string }) =>
    request<{ id: number }>("/api/users/", { method: "POST", body: payload }),

  createAssignment: (payload: { title: string; course: string; due_date?: string }) =>
    request<{ id: number }>("/api/assignments/", { method: "POST", body: payload }),

  listAssignments: () => request<Array<{ id: number; title: string; course: string; due_date?: string }>>("/api/assignments/"),

  listAttendance: (studentId: number) => request<any[]>(`/api/attendance/?student=${studentId}`),
  listSchedule: (studentId: number) => request<any[]>(`/api/student-portal/${studentId}/timetable/`),
  feeStatement: (studentId: number) => request<{ student: number; balance: string; invoices: any[]; payments: any[] }>(`/api/student-portal/${studentId}/fee-statement/`),
  listGradesByEnrollment: (enrollmentId: number) => request<any[]>(`/api/grades/?enrollment=${enrollmentId}`),

  // Admin Dashboard endpoints
  getAdminStats: () => request<{
    total_students: number;
    total_teachers: number;
    total_courses: number;
    monthly_revenue: string;
    revenue_change: string;
  }>("/api/admin-dashboard/stats/"),
  
  getRecentUsers: () => request<Array<{
    id: number;
    name: string;
    email: string;
    role: string;
    department: string;
    status: string;
    join_date: string;
  }>>("/api/admin-dashboard/recent-users/"),
  
  getSystemAlerts: () => request<Array<{
    id: string;
    type: string;
    message: string;
    timestamp: string;
  }>>("/api/admin-dashboard/system-alerts/"),
  
  getUpcomingEvents: () => request<Array<{
    id: number;
    title: string;
    start_date: string;
    end_date: string;
    description: string;
  }>>("/api/admin-dashboard/upcoming-events/"),

  // HOD endpoints
  listApprovals: () => request<any[]>("/api/approvals/"),
  approveRequest: (id: number) => request<{ status: string }>(`/api/approvals/${id}/approve/`, { method: "POST" }),
  rejectRequest: (id: number) => request<{ status: string }>(`/api/approvals/${id}/reject/`, { method: "POST" }),
  listReports: () => request<any[]>("/api/reports/"),
  listCourseAllocations: () => request<any[]>("/api/allocations/"),
  listStudents: () => request<any[]>("/api/students/"),
  listCourses: () => request<any[]>("/api/courses/"),

  // Teacher endpoints
  listMyClasses: (teacherId: number) => request<any[]>(`/api/allocations/?teacher=${teacherId}`),
  listAttendanceRecords: (courseId?: number) => request<any[]>(`/api/attendance/${courseId ? `?course=${courseId}` : ''}`),
  listResources: (teacherId: number) => request<any[]>(`/api/resources/?teacher=${teacherId}`),
  createResource: (payload: { teacher: number; course: number; title: string; url?: string; description?: string }) =>
    request<{ id: number }>("/api/resources/", { method: "POST", body: payload }),

  approve: (id: number) => request<{ status: string }>(`/api/approvals/${id}/approve/`, { method: "POST" }),
  reject: (id: number) => request<{ status: string }>(`/api/approvals/${id}/reject/`, { method: "POST" }),

  generateReport: () => request<{ id: number; status: string }>("/api/reports/generate/", { method: "POST" }),
  
  // Academic Events
  createAcademicEvent: (payload: { title: string; start_date: string; end_date: string; description: string }) =>
    request<{ id: number }>("/api/academic-events/", { method: "POST", body: payload }),
  
  listAcademicEvents: () => request<any[]>("/api/academic-events/"),
}


