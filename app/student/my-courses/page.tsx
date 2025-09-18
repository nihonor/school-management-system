"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Search,
  Bell,
  Settings,
  LogOut,
  FileText,
  CheckCircle,
  CreditCard,
  TrendingUp,
  Award,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function MyCourses() {
  const [searchQuery, setSearchQuery] = useState("")

  const enrolledCourses = [
    {
      id: 1,
      name: "Advanced Mathematics",
      code: "MATH301",
      instructor: "Prof. Sarah Johnson",
      credits: 3,
      grade: "A-",
      attendance: 96,
      schedule: "Mon, Wed, Fri - 9:00 AM",
      room: "Room 204",
      nextClass: "Tomorrow 9:00 AM",
      assignments: 3,
      completedAssignments: 2,
    },
    {
      id: 2,
      name: "Computer Science Fundamentals",
      code: "CS101",
      instructor: "Dr. Michael Chen",
      credits: 4,
      grade: "A",
      attendance: 92,
      schedule: "Tue, Thu - 11:00 AM",
      room: "Lab 101",
      nextClass: "Today 11:00 AM",
      assignments: 4,
      completedAssignments: 4,
    },
    {
      id: 3,
      name: "English Literature",
      code: "ENG201",
      instructor: "Prof. Emily Davis",
      credits: 3,
      grade: "B+",
      attendance: 88,
      schedule: "Mon, Wed - 2:00 PM",
      room: "Room 305",
      nextClass: "Wednesday 2:00 PM",
      assignments: 2,
      completedAssignments: 1,
    },
    {
      id: 4,
      name: "Physics Laboratory",
      code: "PHY150",
      instructor: "Dr. Robert Wilson",
      credits: 2,
      grade: "A-",
      attendance: 100,
      schedule: "Fri - 1:00 PM",
      room: "Physics Lab",
      nextClass: "Friday 1:00 PM",
      assignments: 5,
      completedAssignments: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">EduManage</span>
            </Link>
            <Badge variant="secondary">Student Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>

            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Student" />
                    <AvatarFallback>ST</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Alex Johnson</p>
                    <p className="text-xs leading-none text-muted-foreground">Student ID: STU2024001</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card">
          <nav className="space-y-2 p-4">
            <Link href="/student">
              <Button variant="ghost" className="w-full justify-start">
                <TrendingUp className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Button variant="ghost" className="w-full justify-start bg-primary/10 text-primary">
              <BookOpen className="mr-2 h-4 w-4" />
              My Courses
            </Button>
            <Link href="/student/assignments">
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Assignments
              </Button>
            </Link>
            <Link href="/student/grades">
              <Button variant="ghost" className="w-full justify-start">
                <Award className="mr-2 h-4 w-4" />
                Grades
              </Button>
            </Link>
            <Link href="/student/attendance">
              <Button variant="ghost" className="w-full justify-start">
                <CheckCircle className="mr-2 h-4 w-4" />
                Attendance
              </Button>
            </Link>
            <Link href="/student/schedule">
              <Button variant="ghost" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule
              </Button>
            </Link>
            <Link href="/student/fees-payments">
              <Button variant="ghost" className="w-full justify-start">
                <CreditCard className="mr-2 h-4 w-4" />
                Fees & Payments
              </Button>
            </Link>
            <Link href="/student/settings">
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">My Courses</h1>
                <p className="text-muted-foreground">Your enrolled courses for Fall 2024</p>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{course.code}</Badge>
                      <Badge
                        variant={
                          course.grade.startsWith("A")
                            ? "default"
                            : course.grade.startsWith("B")
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {course.grade}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{course.name}</CardTitle>
                    <CardDescription>{course.instructor}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Award className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>{course.credits} Credits</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className="text-xs">{course.schedule}</span>
                          </div>
                          <div className="flex items-center">
                            <BookOpen className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className="text-xs">{course.room}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className="text-xs">{course.nextClass}</span>
                          </div>
                          <div className="flex items-center">
                            <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className="text-xs">
                              {course.completedAssignments}/{course.assignments} Assignments
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Attendance</span>
                          <span>{course.attendance}%</span>
                        </div>
                        <Progress value={course.attendance} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Assignment Progress</span>
                          <span>{Math.round((course.completedAssignments / course.assignments) * 100)}%</span>
                        </div>
                        <Progress value={(course.completedAssignments / course.assignments) * 100} className="h-2" />
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" className="flex-1">
                          <FileText className="mr-2 h-4 w-4" />
                          Assignments
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <Award className="mr-2 h-4 w-4" />
                          Grades
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Course Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Total Credits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">This semester</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Average Grade</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">A-</div>
                  <p className="text-xs text-muted-foreground">3.85 GPA</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Overall Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94%</div>
                  <p className="text-xs text-muted-foreground">Across all courses</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
