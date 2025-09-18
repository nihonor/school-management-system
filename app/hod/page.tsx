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
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  Search,
  Plus,
  MoreHorizontal,
  Settings,
  LogOut,
  FileText,
  CheckCircle,
  TrendingUp,
  Award,
  BarChart3,
  UserCheck,
  ClipboardList,
} from "lucide-react"
import Link from "next/link"
import { useNotificationStore } from "@/lib/store"
import { NotificationDropdown } from "@/components/notification-dropdown"

export default function HODDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [approvals, setApprovals] = useState([
    {
      id: 1,
      type: "Course Material",
      title: "New Calculus Textbook Request",
      teacher: "Prof. Emily Davis",
      date: "Dec 16, 2024",
      priority: "medium" as const,
      status: "pending" as const,
    },
    {
      id: 2,
      type: "Grade Change",
      title: "Student Grade Adjustment - MATH301",
      teacher: "Prof. Sarah Johnson",
      date: "Dec 15, 2024",
      priority: "high" as const,
      status: "pending" as const,
    },
    {
      id: 3,
      type: "Leave Request",
      title: "Medical Leave Application",
      teacher: "Dr. Robert Wilson",
      date: "Dec 14, 2024",
      priority: "high" as const,
      status: "pending" as const,
    },
    {
      id: 4,
      type: "Course Schedule",
      title: "Extra Class Schedule Request",
      teacher: "Dr. Michael Chen",
      date: "Dec 13, 2024",
      priority: "low" as const,
      status: "pending" as const,
    },
  ])

  const addNotification = useNotificationStore((state) => state.addNotification)

  const handleApproval = (approvalId: number, action: "approve" | "reject") => {
    setApprovals((prev) =>
      prev.map((approval) =>
        approval.id === approvalId ? { ...approval, status: action === "approve" ? "approved" : "rejected" } : approval,
      ),
    )

    const approval = approvals.find((a) => a.id === approvalId)
    if (approval) {
      addNotification({
        title: `Request ${action === "approve" ? "Approved" : "Rejected"}`,
        message: `"${approval.title}" has been ${action === "approve" ? "approved" : "rejected"}`,
        type: action === "approve" ? "success" : "info",
      })
    }
  }

  const handleGenerateReport = () => {
    addNotification({
      title: "Report Generated",
      message: "New department report has been generated successfully",
      type: "success",
    })
  }

  const handleAddFaculty = () => {
    addNotification({
      title: "Faculty Added",
      message: "New faculty member has been added to the department",
      type: "success",
    })
  }

  const departmentStats = [
    {
      title: "Department Teachers",
      value: "24",
      description: "Active faculty members",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Total Students",
      value: "486",
      description: "Enrolled in department",
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "Active Courses",
      value: "18",
      description: "This semester",
      icon: BookOpen,
      color: "text-purple-600",
    },
    {
      title: "Department Rating",
      value: "4.7/5",
      description: "Student satisfaction",
      icon: Award,
      color: "text-yellow-600",
    },
  ]

  const departmentTeachers = [
    {
      id: 1,
      name: "Prof. Sarah Johnson",
      email: "sarah.johnson@school.edu",
      subject: "Advanced Mathematics",
      classes: 4,
      students: 128,
      rating: 4.8,
      status: "Active",
      experience: "8 years",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      email: "michael.chen@school.edu",
      subject: "Statistics & Probability",
      classes: 3,
      students: 95,
      rating: 4.6,
      status: "Active",
      experience: "12 years",
    },
    {
      id: 3,
      name: "Prof. Emily Davis",
      email: "emily.davis@school.edu",
      subject: "Calculus",
      classes: 5,
      students: 156,
      rating: 4.9,
      status: "Active",
      experience: "6 years",
    },
    {
      id: 4,
      name: "Dr. Robert Wilson",
      email: "robert.wilson@school.edu",
      subject: "Linear Algebra",
      classes: 2,
      students: 67,
      rating: 4.5,
      status: "On Leave",
      experience: "15 years",
    },
  ]

  const departmentCourses = [
    {
      id: 1,
      name: "Advanced Mathematics",
      code: "MATH301",
      instructor: "Prof. Sarah Johnson",
      students: 32,
      capacity: 35,
      completion: 75,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Statistics & Probability",
      code: "MATH250",
      instructor: "Dr. Michael Chen",
      students: 28,
      capacity: 30,
      completion: 60,
      rating: 4.6,
    },
    {
      id: 3,
      name: "Calculus I",
      code: "MATH201",
      instructor: "Prof. Emily Davis",
      students: 35,
      capacity: 35,
      completion: 45,
      rating: 4.9,
    },
    {
      id: 4,
      name: "Linear Algebra",
      code: "MATH350",
      instructor: "Dr. Robert Wilson",
      students: 25,
      capacity: 30,
      completion: 80,
      rating: 4.5,
    },
  ]

  const departmentReports = [
    {
      id: 1,
      title: "Monthly Performance Report",
      description: "Department performance metrics for November 2024",
      date: "Dec 1, 2024",
      type: "Performance",
      status: "Generated",
    },
    {
      id: 2,
      title: "Student Attendance Analysis",
      description: "Comprehensive attendance report across all courses",
      date: "Nov 28, 2024",
      type: "Attendance",
      status: "Generated",
    },
    {
      id: 3,
      title: "Faculty Evaluation Summary",
      description: "Quarterly faculty performance evaluation",
      date: "Nov 25, 2024",
      type: "Evaluation",
      status: "Generated",
    },
    {
      id: 4,
      title: "Course Completion Report",
      description: "Semester course completion statistics",
      date: "Nov 20, 2024",
      type: "Academic",
      status: "Generated",
    },
  ]

  const pendingApprovals = approvals.filter((a) => a.status === "pending")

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
            <Badge variant="secondary">HOD Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search teachers, courses..."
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
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="HOD" />
                    <AvatarFallback>HD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Dr. James Anderson</p>
                    <p className="text-xs leading-none text-muted-foreground">Head of Mathematics Department</p>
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
              <BarChart3 className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Faculty Management
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <BookOpen className="mr-2 h-4 w-4" />
              Course Oversight
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approvals
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Management
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <TrendingUp className="mr-2 h-4 w-4" />
              Analytics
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
                <h1 className="text-3xl font-bold">HOD Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Dr. Anderson! Here's your department overview.</p>
              </div>
              <Button onClick={handleGenerateReport}>
                <Plus className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {departmentStats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="faculty">Faculty</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="approvals">Approvals ({pendingApprovals.length})</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Department Performance */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Department Performance</CardTitle>
                      <CardDescription>Key metrics and trends</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Student Satisfaction</span>
                            <span>94%</span>
                          </div>
                          <Progress value={94} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Course Completion Rate</span>
                            <span>87%</span>
                          </div>
                          <Progress value={87} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Faculty Performance</span>
                            <span>91%</span>
                          </div>
                          <Progress value={91} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Resource Utilization</span>
                            <span>78%</span>
                          </div>
                          <Progress value={78} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Pending Approvals */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Pending Approvals</CardTitle>
                      <CardDescription>Items requiring your attention</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pendingApprovals.slice(0, 4).map((approval) => (
                          <div key={approval.id} className="flex items-center space-x-4">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                approval.priority === "high"
                                  ? "bg-red-500"
                                  : approval.priority === "medium"
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                              }`}
                            />
                            <div className="flex-1 space-y-1">
                              <p className="text-sm font-medium leading-none">{approval.title}</p>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline">{approval.type}</Badge>
                                <p className="text-xs text-muted-foreground">{approval.teacher}</p>
                              </div>
                            </div>
                            <Badge
                              variant={
                                approval.priority === "high"
                                  ? "destructive"
                                  : approval.priority === "medium"
                                    ? "default"
                                    : "secondary"
                              }
                            >
                              {approval.priority}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="faculty" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Faculty Management</CardTitle>
                        <CardDescription>Manage department teachers and staff</CardDescription>
                      </div>
                      <Button onClick={handleAddFaculty}>
                        <UserCheck className="mr-2 h-4 w-4" />
                        Add Faculty
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Subject</TableHead>
                          <TableHead>Classes</TableHead>
                          <TableHead>Students</TableHead>
                          <TableHead>Rating</TableHead>
                          <TableHead>Experience</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {departmentTeachers.map((teacher) => (
                          <TableRow key={teacher.id}>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback>
                                    {teacher.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{teacher.name}</p>
                                  <p className="text-xs text-muted-foreground">{teacher.email}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>{teacher.subject}</TableCell>
                            <TableCell>{teacher.classes}</TableCell>
                            <TableCell>{teacher.students}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-1">
                                <Award className="h-4 w-4 text-yellow-500" />
                                <span>{teacher.rating}</span>
                              </div>
                            </TableCell>
                            <TableCell>{teacher.experience}</TableCell>
                            <TableCell>
                              <Badge variant={teacher.status === "Active" ? "default" : "secondary"}>
                                {teacher.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Profile</DropdownMenuItem>
                                  <DropdownMenuItem>Performance Review</DropdownMenuItem>
                                  <DropdownMenuItem>Assign Courses</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>Send Message</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Course Oversight</CardTitle>
                        <CardDescription>Monitor and manage department courses</CardDescription>
                      </div>
                      <Button
                        onClick={() =>
                          addNotification({
                            title: "Course Added",
                            message: "New course has been added to the department",
                            type: "success",
                          })
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Course
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departmentCourses.map((course) => (
                        <Card key={course.id} className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline">{course.code}</Badge>
                              <div className="flex items-center space-x-1">
                                <Award className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm">{course.rating}</span>
                              </div>
                            </div>
                            <CardTitle className="text-lg">{course.name}</CardTitle>
                            <CardDescription>{course.instructor}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span>
                                  Students: {course.students}/{course.capacity}
                                </span>
                                <span>{Math.round((course.students / course.capacity) * 100)}% Full</span>
                              </div>
                              <Progress value={(course.students / course.capacity) * 100} className="h-2" />
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>Course Progress</span>
                                  <span>{course.completion}%</span>
                                </div>
                                <Progress value={course.completion} className="h-2" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="approvals" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Approvals</CardTitle>
                    <CardDescription>Review and approve department requests</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingApprovals.map((approval) => (
                        <div key={approval.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                approval.priority === "high"
                                  ? "bg-red-500"
                                  : approval.priority === "medium"
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                              }`}
                            />
                            <div>
                              <p className="text-sm font-medium">{approval.title}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge variant="outline">{approval.type}</Badge>
                                <span className="text-xs text-muted-foreground">{approval.teacher}</span>
                                <span className="text-xs text-muted-foreground">•</span>
                                <span className="text-xs text-muted-foreground">{approval.date}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => handleApproval(approval.id, "reject")}>
                              Reject
                            </Button>
                            <Button size="sm" onClick={() => handleApproval(approval.id, "approve")}>
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                      {pendingApprovals.length === 0 && (
                        <div className="text-center py-8">
                          <CheckCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <h3 className="text-lg font-medium mb-2">All Caught Up!</h3>
                          <p className="text-muted-foreground">No pending approvals at the moment.</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Department Reports</CardTitle>
                        <CardDescription>Generated reports and analytics</CardDescription>
                      </div>
                      <Button
                        onClick={() =>
                          addNotification({
                            title: "Report Generated",
                            message: "New department report has been generated",
                            type: "success",
                          })
                        }
                      >
                        <ClipboardList className="mr-2 h-4 w-4" />
                        Generate New Report
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departmentReports.map((report) => (
                        <Card key={report.id} className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline">{report.type}</Badge>
                              <Badge variant="secondary">{report.status}</Badge>
                            </div>
                            <CardTitle className="text-lg">{report.title}</CardTitle>
                            <CardDescription>{report.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">{report.date}</span>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    addNotification({
                                      title: "Report Downloaded",
                                      message: `${report.title} has been downloaded`,
                                      type: "success",
                                    })
                                  }
                                >
                                  Download
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
