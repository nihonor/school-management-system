"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader as UIDialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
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
  Clock,
  Download,
  CreditCard,
  TrendingUp,
  Award,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { useNotificationStore } from "@/lib/store"
import { API_BASE_URL } from "@/lib/api"
import { NotificationDropdown } from "@/components/notification-dropdown"

export default function StudentDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [assignmentOpen, setAssignmentOpen] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState<any | null>(null)
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      course: "MATH301",
      title: "Final Exam",
      dueDate: "Dec 22, 2024",
      type: "Exam",
      priority: "high" as const,
      submitted: false,
    },
    {
      id: 2,
      course: "CS101",
      title: "Final Project Submission",
      dueDate: "Dec 20, 2024",
      type: "Project",
      priority: "high" as const,
      submitted: false,
    },
    {
      id: 3,
      course: "ENG201",
      title: "Research Paper",
      dueDate: "Dec 25, 2024",
      type: "Assignment",
      priority: "medium" as const,
      submitted: false,
    },
    {
      id: 4,
      course: "PHY150",
      title: "Lab Report #4",
      dueDate: "Dec 28, 2024",
      type: "Report",
      priority: "low" as const,
      submitted: false,
    },
  ])

  const addNotification = useNotificationStore((state) => state.addNotification)

  const handleSubmitAssignment = (assignmentId: number) => {
    setAssignments((prev) =>
      prev.map((assignment) => (assignment.id === assignmentId ? { ...assignment, submitted: true } : assignment)),
    )

    const assignment = assignments.find((a) => a.id === assignmentId)
    if (assignment) {
      addNotification({
        title: "Assignment Submitted",
        message: `"${assignment.title}" has been submitted successfully`,
        type: "success",
      })
    }

  }

  const handleOpenAssignment = (assignment: any) => {
    setSelectedAssignment(assignment)
    setAssignmentOpen(true)
    addNotification({
      title: "Assignment",
      message: `Opening details for "${assignment.title}"`,
      type: "info",
    })
  }

  const handleDownloadTranscript = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/student/transcript`, { method: "GET" })
      if (!res.ok) throw new Error(`Failed with status ${res.status}`)

      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)

      // Try to get filename from header, fallback to default
      const disposition = res.headers.get("content-disposition") || ""
      const match = disposition.match(/filename=([^;]+)/i)
      const filename = match ? match[1] : `transcript_${Date.now()}.csv`

      const a = document.createElement("a")
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)

      addNotification({
        title: "Transcript Downloaded",
        message: "Your official transcript has been downloaded",
        type: "success",
      })
    } catch (err: any) {
      addNotification({
        title: "Download Failed",
        message: err?.message || "Unable to download transcript. Please try again.",
        type: "error",
      })
    }
  }

  const handlePayFees = () => {
    addNotification({
      title: "Payment Initiated",
      message: "Fee payment process has been started",
      type: "info",
    })
  }

  const studentStats = [
    {
      title: "Current GPA",
      value: "3.85",
      description: "Out of 4.0",
      icon: Award,
      color: "text-green-600",
    },
    {
      title: "Enrolled Courses",
      value: "6",
      description: "This semester",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Attendance Rate",
      value: "94%",
      description: "Overall attendance",
      icon: CheckCircle,
      color: "text-purple-600",
    },
    {
      title: "Pending Fees",
      value: "$1,250",
      description: "Due by Dec 30",
      icon: CreditCard,
      color: "text-orange-600",
    },
  ]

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
    },
  ]

  const recentGrades = [
    {
      id: 1,
      course: "MATH301",
      assignment: "Midterm Exam",
      grade: "A-",
      points: "87/100",
      date: "Dec 15, 2024",
      feedback: "Excellent work on calculus problems",
    },
    {
      id: 2,
      course: "CS101",
      assignment: "Programming Project",
      grade: "A",
      points: "95/100",
      date: "Dec 12, 2024",
      feedback: "Clean code and good documentation",
    },
    {
      id: 3,
      course: "ENG201",
      assignment: "Essay Analysis",
      grade: "B+",
      points: "82/100",
      date: "Dec 10, 2024",
      feedback: "Good analysis, needs more depth",
    },
    {
      id: 4,
      course: "PHY150",
      assignment: "Lab Report #3",
      grade: "A-",
      points: "88/100",
      date: "Dec 8, 2024",
      feedback: "Accurate measurements and conclusions",
    },
  ]

  const announcements = [
    {
      id: 1,
      title: "Winter Break Schedule",
      content: "Classes will resume on January 15, 2025",
      date: "Dec 16, 2024",
      priority: "info",
    },
    {
      id: 2,
      title: "Library Extended Hours",
      content: "Library will be open 24/7 during finals week",
      date: "Dec 15, 2024",
      priority: "info",
    },
    {
      id: 3,
      title: "Fee Payment Reminder",
      content: "Semester fees are due by December 30, 2024",
      date: "Dec 14, 2024",
      priority: "warning",
    },
  ]

  const pendingAssignments = assignments.filter((a) => !a.submitted)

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
                placeholder="Search courses, assignments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>

            <NotificationDropdown />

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
            <Button variant="ghost" className="w-full justify-start bg-primary/10 text-primary">
              <TrendingUp className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Link href="/student/my-courses">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                My Courses
              </Button>
            </Link>
            <Button variant="ghost" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Assignments
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Award className="mr-2 h-4 w-4" />
              Grades
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <CheckCircle className="mr-2 h-4 w-4" />
              Attendance
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <CreditCard className="mr-2 h-4 w-4" />
              Fees & Payments
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Student Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Alex! Here's your academic overview.</p>
              </div>
              <Button onClick={handleDownloadTranscript}>
                <Download className="mr-2 h-4 w-4" />
                Download Transcript
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {studentStats.map((stat, index) => (
                <Card
                  key={index}
                  className={index === 3 ? "cursor-pointer hover:shadow-md transition-shadow" : ""}
                  onClick={index === 3 ? handlePayFees : undefined}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                    {index === 3 && (
                      <Button size="sm" className="mt-2 w-full">
                        Pay Now
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="grades">Grades</TabsTrigger>
                <TabsTrigger value="assignments">Assignments</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Grades */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Grades</CardTitle>
                      <CardDescription>Your latest assignment and exam results</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentGrades.slice(0, 4).map((grade) => (
                          <div key={grade.id} className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium">{grade.assignment}</p>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline">{grade.course}</Badge>
                                <span className="text-xs text-muted-foreground">{grade.date}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge
                                variant={
                                  grade.grade.startsWith("A")
                                    ? "default"
                                    : grade.grade.startsWith("B")
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {grade.grade}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">{grade.points}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Upcoming Assignments */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Assignments</CardTitle>
                      <CardDescription>Deadlines and important dates</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pendingAssignments.map((assignment) => (
                          <div key={assignment.id} className="flex items-center space-x-4">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                assignment.priority === "high"
                                  ? "bg-red-500"
                                  : assignment.priority === "medium"
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                              }`}
                            />
                            <div className="flex-1 space-y-1">
                              <p className="text-sm font-medium leading-none">{assignment.title}</p>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline">{assignment.course}</Badge>
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                  <p className="text-xs text-muted-foreground">{assignment.dueDate}</p>
                                </div>
                              </div>
                            </div>
                            <Badge variant="outline">{assignment.type}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Announcements */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Announcements</CardTitle>
                      <CardDescription>Important updates and notifications</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {announcements.map((announcement) => (
                          <div key={announcement.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                            <div className="mt-1">
                              {announcement.priority === "warning" ? (
                                <AlertCircle className="h-4 w-4 text-yellow-500" />
                              ) : (
                                <Bell className="h-4 w-4 text-blue-500" />
                              )}
                            </div>
                            <div className="flex-1 space-y-1">
                              <p className="text-sm font-medium">{announcement.title}</p>
                              <p className="text-sm text-muted-foreground">{announcement.content}</p>
                              <p className="text-xs text-muted-foreground">{announcement.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="courses" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Enrolled Courses</CardTitle>
                    <CardDescription>Your current semester courses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span>Credits: {course.credits}</span>
                                <span>{course.schedule}</span>
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>Attendance</span>
                                  <span>{course.attendance}%</span>
                                </div>
                                <Progress value={course.attendance} className="h-2" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="grades" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Grade Report</CardTitle>
                        <CardDescription>Detailed view of all your grades</CardDescription>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() =>
                          addNotification({
                            title: "Grades Exported",
                            message: "Your grade report has been exported successfully",
                            type: "success",
                          })
                        }
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Export Grades
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Course</TableHead>
                          <TableHead>Assignment</TableHead>
                          <TableHead>Grade</TableHead>
                          <TableHead>Points</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Feedback</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentGrades.map((grade) => (
                          <TableRow key={grade.id}>
                            <TableCell>
                              <Badge variant="outline">{grade.course}</Badge>
                            </TableCell>
                            <TableCell className="font-medium">{grade.assignment}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  grade.grade.startsWith("A")
                                    ? "default"
                                    : grade.grade.startsWith("B")
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {grade.grade}
                              </Badge>
                            </TableCell>
                            <TableCell>{grade.points}</TableCell>
                            <TableCell>{grade.date}</TableCell>
                            <TableCell className="max-w-xs truncate">{grade.feedback}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="assignments" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Assignments</CardTitle>
                      <CardDescription>Assignments due soon</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pendingAssignments
                          .filter((assignment) => assignment.priority === "high" || assignment.priority === "medium")
                          .map((assignment) => (
                            <div
                              key={assignment.id}
                              className="flex items-center justify-between p-3 border rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <div
                                  className={`w-3 h-3 rounded-full ${
                                    assignment.priority === "high" ? "bg-red-500" : "bg-yellow-500"
                                  }`}
                                />
                                <div>
                                  <p className="text-sm font-medium">{assignment.title}</p>
                                  <div className="flex items-center space-x-2">
                                    <Badge variant="outline">{assignment.course}</Badge>
                                    <p className="text-xs text-muted-foreground">Due: {assignment.dueDate}</p>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2 min-w-[180px]">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="bg-transparent"
                                  onClick={() => handleOpenAssignment(assignment)}
                                >
                                  Open
                                </Button>
                                <Button size="sm" onClick={() => handleSubmitAssignment(assignment.id)}>
                                  Submit
                                </Button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Assignment Calendar</CardTitle>
                      <CardDescription>Your assignment schedule</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-muted-foreground">
                          <div>Sun</div>
                          <div>Mon</div>
                          <div>Tue</div>
                          <div>Wed</div>
                          <div>Thu</div>
                          <div>Fri</div>
                          <div>Sat</div>
                        </div>
                        <div className="grid grid-cols-7 gap-2">
                          {Array.from({ length: 35 }, (_, i) => (
                            <div
                              key={i}
                              className={`aspect-square flex items-center justify-center text-sm border rounded cursor-pointer hover:bg-muted transition-colors ${
                                i === 15 || i === 17 || i === 20 || i === 23 ? "bg-primary text-primary-foreground" : ""
                              }`}
                              onClick={() => {
                                if (i === 15 || i === 17 || i === 20 || i === 23) {
                                  addNotification({
                                    title: "Assignment Due",
                                    message: `You have an assignment due on ${i + 1}th`,
                                    type: "info",
                                  })
                                }
                              }}
                            >
                              {i + 1 <= 31 ? i + 1 : ""}
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
            {/* Assignment Detail Modal */}
            <Dialog open={assignmentOpen} onOpenChange={setAssignmentOpen}>
              <DialogContent>
                <UIDialogHeader>
                  <DialogTitle>
                    {selectedAssignment ? selectedAssignment.title : "Assignment"}
                  </DialogTitle>
                  <DialogDescription>View details for this assignment.</DialogDescription>
                </UIDialogHeader>
                <div className="space-y-4 py-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Course</div>
                      <div className="font-medium">{selectedAssignment?.course ?? "—"}</div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Due Date</div>
                      <div className="font-medium">{selectedAssignment?.dueDate ?? "—"}</div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Type</div>
                      <div className="font-medium">{selectedAssignment?.type ?? "—"}</div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Priority</div>
                      <div className="font-medium capitalize">{selectedAssignment?.priority ?? "—"}</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="text-muted-foreground">Instructions</div>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Ensure your submission is in PDF format.</li>
                      <li>Show all your work for full credit.</li>
                      <li>Name your file as: LastName_FirstName_Assignment.pdf</li>
                    </ul>
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Close</Button>
                  </DialogClose>
                  {selectedAssignment && (
                    <Button onClick={() => {
                      handleSubmitAssignment(selectedAssignment.id)
                      setAssignmentOpen(false)
                    }}>Submit</Button>
                  )}
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </main>
      </div>
    </div>
  )
}
