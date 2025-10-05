"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// User Management Store
interface User {
  id: number
  name: string
  email: string
  role: "admin" | "teacher" | "student" | "hod" | "finance"
  department: string
  status: "Active" | "Pending" | "Inactive"
  joinDate: string
  lastLogin: string
}

interface UserStore {
  users: User[]
  addUser: (user: Omit<User, "id">) => void
  updateUser: (id: number, user: Partial<User>) => void
  deleteUser: (id: number) => void
  searchUsers: (query: string) => User[]
  setUsers: (users: User[]) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      users: [
        {
          id: 1,
          name: "Sarah Johnson",
          email: "sarah.johnson@school.edu",
          role: "teacher",
          department: "Mathematics",
          status: "Active",
          joinDate: "2024-01-15",
          lastLogin: "2 hours ago",
        },
        {
          id: 2,
          name: "Michael Chen",
          email: "michael.chen@school.edu",
          role: "student",
          department: "Computer Science",
          status: "Active",
          joinDate: "2024-01-10",
          lastLogin: "1 day ago",
        },
        {
          id: 3,
          name: "Emily Davis",
          email: "emily.davis@school.edu",
          role: "hod",
          department: "English",
          status: "Active",
          joinDate: "2024-01-08",
          lastLogin: "30 minutes ago",
        },
        {
          id: 4,
          name: "Robert Wilson",
          email: "robert.wilson@school.edu",
          role: "finance",
          department: "Administration",
          status: "Pending",
          joinDate: "2024-01-12",
          lastLogin: "Never",
        },
      ],
      addUser: (user) =>
        set((state) => ({
          users: [...state.users, { ...user, id: Date.now() }],
        })),
      updateUser: (id, updatedUser) =>
        set((state) => ({
          users: state.users.map((user) => (user.id === id ? { ...user, ...updatedUser } : user)),
        })),
      deleteUser: (id) =>
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        })),
      setUsers: (users) => set({ users }),
      searchUsers: (query) => {
        const { users } = get()
        if (!query) return users
        return users.filter(
          (user) =>
            user.name.toLowerCase().includes(query.toLowerCase()) ||
            user.email.toLowerCase().includes(query.toLowerCase()) ||
            user.department.toLowerCase().includes(query.toLowerCase()),
        )
      },
    }),
    {
      name: "user-store",
    },
  ),
)

// Event Store (Academic Calendar)
interface EventItem {
  id: number
  title: string
  description: string
  date: string // ISO
  location: string
}

interface EventStore {
  events: EventItem[]
  addEvent: (event: Omit<EventItem, "id">) => void
  updateEvent: (id: number, event: Partial<EventItem>) => void
  deleteEvent: (id: number) => void
}

export const useEventStore = create<EventStore>()(
  persist(
    (set) => ({
      events: [
        {
          id: 10001,
          title: "Semester Starts",
          description: "First day of classes",
          date: new Date().toISOString().slice(0, 10),
          location: "Main Campus",
        },
      ],
      addEvent: (event) => set((state) => ({ events: [{ ...event, id: Date.now() }, ...state.events] })),
      updateEvent: (id, updated) =>
        set((state) => ({ events: state.events.map((e) => (e.id === id ? { ...e, ...updated } : e)) })),
      deleteEvent: (id) => set((state) => ({ events: state.events.filter((e) => e.id !== id) })),
    }),
    { name: "event-store" },
  ),
)

// Course Management Store
interface Course {
  id: number
  name: string
  code: string
  department: string
  instructor: string
  students: number
  credits: number
  semester: string
  status: "Active" | "Inactive"
  schedule: string
  room: string
}

interface CourseStore {
  courses: Course[]
  addCourse: (course: Omit<Course, "id">) => void
  updateCourse: (id: number, course: Partial<Course>) => void
  deleteCourse: (id: number) => void
  searchCourses: (query: string) => Course[]
  setCourses: (courses: Course[]) => void
}

export const useCourseStore = create<CourseStore>()(
  persist(
    (set, get) => ({
      courses: [
        {
          id: 1,
          name: "Advanced Mathematics",
          code: "MATH301",
          department: "Mathematics",
          instructor: "Prof. Sarah Johnson",
          students: 32,
          credits: 3,
          semester: "Fall 2024",
          status: "Active",
          schedule: "Mon, Wed, Fri - 9:00 AM",
          room: "Room 204",
        },
        {
          id: 2,
          name: "Computer Science Fundamentals",
          code: "CS101",
          department: "Computer Science",
          instructor: "Dr. Michael Chen",
          students: 45,
          credits: 4,
          semester: "Fall 2024",
          status: "Active",
          schedule: "Tue, Thu - 11:00 AM",
          room: "Lab 101",
        },
      ],
      addCourse: (course) =>
        set((state) => ({
          courses: [...state.courses, { ...course, id: Date.now() }],
        })),
      updateCourse: (id, updatedCourse) =>
        set((state) => ({
          courses: state.courses.map((course) => (course.id === id ? { ...course, ...updatedCourse } : course)),
        })),
      deleteCourse: (id) =>
        set((state) => ({
          courses: state.courses.filter((course) => course.id !== id),
        })),
      setCourses: (courses) => set({ courses }),
      searchCourses: (query) => {
        const { courses } = get()
        if (!query) return courses
        return courses.filter(
          (course) =>
            course.name.toLowerCase().includes(query.toLowerCase()) ||
            course.code.toLowerCase().includes(query.toLowerCase()) ||
            course.instructor.toLowerCase().includes(query.toLowerCase()),
        )
      },
    }),
    {
      name: "course-store",
    },
  ),
)

// Notification Store
interface Notification {
  id: number
  title: string
  message: string
  type: "info" | "warning" | "success" | "error"
  timestamp: string
  read: boolean
}

interface NotificationStore {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void
  markAsRead: (id: number) => void
  clearAll: () => void
  unreadCount: () => number
}

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      notifications: [
        {
          id: 1,
          title: "System Maintenance",
          message: "Server maintenance scheduled for tonight at 2 AM",
          type: "warning",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          read: false,
        },
        {
          id: 2,
          title: "Registration Open",
          message: "New semester registration opens tomorrow",
          type: "info",
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          read: false,
        },
      ],
      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            {
              ...notification,
              id: Date.now(),
              timestamp: new Date().toISOString(),
              read: false,
            },
            ...state.notifications,
          ],
        })),
      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id ? { ...notification, read: true } : notification,
          ),
        })),
      clearAll: () => set({ notifications: [] }),
      unreadCount: () => {
        const { notifications } = get()
        return notifications.filter((n) => !n.read).length
      },
    }),
    {
      name: "notification-store",
    },
  ),
)
