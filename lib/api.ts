export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

let authToken: string | null = null

export function setAuthToken(token: string | null) {
  authToken = token
}

async function request<T>(path: string, options: { method?: HttpMethod; body?: any; headers?: Record<string, string> } = {}) {
  const { method = "GET", body, headers = {} } = options
  // Ensure auth token is available on the client even if setAuthToken wasn't called yet
  if (!authToken && typeof window !== 'undefined') {
    try {
      const stored = window.localStorage?.getItem('access_token')
      if (stored) authToken = stored
    } catch {}
  }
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
    // Try to extract a helpful message from JSON; fall back to text
    const contentType = res.headers.get("content-type") || ""
    let message = "Request failed"
    if (contentType.includes("application/json")) {
      try {
        const data = await res.json()
        message =
          data?.detail ||
          (Array.isArray(data?.non_field_errors) ? data.non_field_errors[0] : undefined) ||
          data?.error ||
          JSON.stringify(data)
      } catch {}
    } else {
      const text = await res.text().catch(() => "")
      message = text || message
    }
    const err = new Error(message)
    ;(err as any).status = res.status
    throw err
  }
  if (res.status === 204) return null as unknown as T
  return (await res.json()) as T
}

export const api = {
  login: (payload: { username: string; password: string }) =>
    request<{ access: string; refresh: string; user: any }>("/api/auth/jwt/create/", { method: "POST", body: payload }),

  logout: (refreshToken: string) =>
    request<{ message: string }>("/api/auth/logout/", { method: "POST", body: { refresh: refreshToken } }),

  createUser: (payload: { name: string; email: string; role: string; department: string }) =>
    request<{ id: number; temp_password?: string }>("/api/users/", { method: "POST", body: payload }),

  createAssignment: (payload: { title: string; course: string; due_date?: string }) =>
    request<{ id: number }>("/api/assignments/", { method: "POST", body: payload }),

  listAssignments: () => request<Array<{ id: number; title: string; course: string; due_date?: string }>>("/api/assignments/"),

  listAttendance: (studentId: number) => request<any[]>(`/api/attendance/?student=${studentId}`),
  createAttendanceSession: (payload: { course: number; taken_by: number; date?: string; entries: Array<{ student: number; status: string; notes?: string }> }) =>
    request<{ created: number }>(`/api/attendance/session/`, { method: "POST", body: payload }),
  listCourseRoster: (courseId: number) => request<{ course: number; students: Array<{ id: number; student_id: string; name: string; email: string }> }>(`/api/attendance/roster/?course=${courseId}`),
  listSchedule: (studentId: number) => request<any[]>(`/api/student-portal/${studentId}/timetable/`),
  feeStatement: (studentId: number) => request<{ student: number; balance: string; invoices: any[]; payments: any[] }>(`/api/student-portal/${studentId}/fee-statement/`),
  listGradesByEnrollment: (enrollmentId: number) => request<any[]>(`/api/grades/?enrollment=${enrollmentId}`),
  
  // Student dashboard endpoints
  getStudentDashboard: (studentId: number) => request<{
    gpa: string;
    enrolled_courses: number;
    attendance_rate: string;
    pending_fees: string;
    recent_grades: any[];
    upcoming_assignments: any[];
    announcements: any[];
  }>(`/api/student-portal/${studentId}/dashboard/`),
  
  getStudentCourses: (studentId: number) => request<any[]>(`/api/student-portal/${studentId}/courses/`),
  getStudentGrades: (studentId: number) => request<any[]>(`/api/student-portal/${studentId}/grades/`),
  getStudentAssignments: (studentId: number) => request<any[]>(`/api/assignments/?student=${studentId}`),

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

  // Alias to satisfy Admin page "all users" search for now
  listUsers: () => request<Array<{
    id: number;
    name: string;
    email: string;
    role: string;
    department: string;
    status?: string;
    join_date?: string;
  }>>("/api/users/"),

  // Convenience helper for teacher dropdowns
  listTeachers: async () => {
    const users = await request<Array<{
      id: number;
      name: string;
      email: string;
      role: string;
      department: string;
      status?: string;
      join_date?: string;
    }>>("/api/users/");
    const teachers = users.filter((u) => u.role === "teacher");
    return teachers.length > 0 ? teachers : users; // fallback: show all users if none tagged as teacher
  },

  updateUser: (id: number, payload: { role?: string; department?: string; is_active?: boolean }) =>
    request<{ status: string }>(`/api/users/${id}/`, { method: "PATCH", body: payload }),

  toggleUserActive: (id: number) => request<{ status: string }>(`/api/users/${id}/toggle_active/`, { method: "POST" }),

  deleteUser: (id: number) => request<null>(`/api/users/${id}/`, { method: "DELETE" }),

  resetUserPassword: (id: number) => request<{ temp_password: string }>(`/api/users/${id}/reset_password/`, { method: "POST" }),
  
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
  getStudentByUser: (userId: number) => request<any[]>(`/api/students/?user=${userId}`),
  listCourses: () => request<any[]>("/api/courses/"),
  createCourse: (payload: { name: string; code: string; department: string; instructor: string; students?: number; credits?: number; semester?: string; status?: string; schedule?: string; room?: string }) =>
    // Map UI form fields to backend Course model fields
    request<{ id: number }>("/api/courses/", {
      method: "POST",
      body: {
        code: payload.code,
        title: payload.name,
        description: payload.department ? `Department: ${payload.department}` : "",
        credits: payload.credits ?? 3,
      },
    }),

  // Teacher endpoints
  listMyClasses: (teacherId: number) => request<any[]>(`/api/allocations/?teacher=${teacherId}`),
  listAttendanceRecords: (courseId?: number) => request<any[]>(`/api/attendance/${courseId ? `?course=${courseId}` : ''}`),
  listResources: (teacherId: number) => request<any[]>(`/api/resources/?teacher=${teacherId}`),
  createResource: (payload: { teacher: number; course: number; title: string; url?: string; description?: string }) =>
    request<{ id: number }>("/api/resources/", { method: "POST", body: payload }),
  
  // Teacher dashboard endpoints
  getTeacherDashboard: (teacherId: number) => request<{
    total_classes: number;
    total_students: number;
    pending_assignments: number;
    attendance_rate: string;
    my_classes: any[];
    recent_students: any[];
    upcoming_tasks: any[];
  }>(`/api/teacher-portal/${teacherId}/dashboard/`),
  
  getTeacherClasses: (teacherId: number) => request<any[]>(`/api/teacher-portal/${teacherId}/classes/`),
  getTeacherStudents: (teacherId: number) => request<any[]>(`/api/teacher-portal/${teacherId}/students/`),

  approve: (id: number) => request<{ status: string }>(`/api/approvals/${id}/approve/`, { method: "POST" }),
  reject: (id: number) => request<{ status: string }>(`/api/approvals/${id}/reject/`, { method: "POST" }),

  generateReport: () => request<{ id: number; status: string }>("/api/reports/generate/", { method: "POST" }),
  
  // Academic Events
  createAcademicEvent: (payload: { title: string; start_date: string; end_date: string; description: string }) =>
    request<{ id: number }>("/api/academic-events/", { method: "POST", body: payload }),
  
  listAcademicEvents: () => request<any[]>("/api/academic-events/"),

  // Finance endpoints
  getFinanceDashboard: () => request<{
    total_revenue: string;
    outstanding_fees: string;
    monthly_collection: string;
    active_students: number;
    recent_transactions: any[];
    outstanding_fees_list: any[];
    monthly_revenue: any[];
  }>("/api/finance-dashboard/stats/"),
  
  listTransactions: () => request<any[]>("/api/payments/"),
  listOutstandingFees: () => request<any[]>("/api/invoices/?is_paid=false"),
  listInvoices: () => request<any[]>("/api/invoices/"),
}


