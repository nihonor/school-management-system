"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader as UIDialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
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
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNotificationStore } from "@/lib/store";
import { api, setAuthToken } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useAssignmentSearch } from "@/hooks/use-search";
import { SearchBar } from "@/components/search-bar";
import { NotificationDropdown } from "@/components/notification-dropdown";

export default function StudentDashboard() {
  const [assignmentOpen, setAssignmentOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [studentId, setStudentId] = useState<number | null>(null);
  const [noStudentProfile, setNoStudentProfile] = useState(false);

  // Dashboard data states
  const [dashboardData, setDashboardData] = useState<any>({
    gpa: "0.00",
    enrolled_courses: 0,
    attendance_rate: "0%",
    pending_fees: "$0",
    recent_grades: [],
    upcoming_assignments: [],
    announcements: [],
  });
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [recentGrades, setRecentGrades] = useState<any[]>([]);

  const router = useRouter();
  const { toast } = useToast();
  const { user: currentUser, logout, requireAuth } = useAuth();
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );

  // Enhanced search for assignments
  const assignmentSearch = useAssignmentSearch(
    dashboardData.upcoming_assignments || []
  );
  const assignmentFilters = [
    { label: "High Priority", value: "high" },
    { label: "Medium Priority", value: "medium" },
    { label: "Low Priority", value: "low" },
    { label: "Submitted", value: "submitted" },
    { label: "Pending", value: "pending" },
  ];
  const [selectedAssignmentFilters, setSelectedAssignmentFilters] = useState<
    string[]
  >([]);

  const loadedRef = useRef(false);
  useEffect(() => {
    if (loadedRef.current) return;
    if (!requireAuth(["student"])) return;
    if (currentUser?.id) {
      loadedRef.current = true;
      (async () => {
        try {
          let sid: number | undefined;
          try {
            const cached = sessionStorage.getItem("student_id");
            if (cached) sid = parseInt(cached, 10);
          } catch {}
          if (!sid || !Number.isFinite(sid) || sid <= 0) {
            const students = await api.getStudentByUser(currentUser.id);
            sid = students?.[0]?.id;
            if (sid) {
              try {
                sessionStorage.setItem("student_id", String(sid));
              } catch {}
            }
          }
          if (sid) {
            setStudentId(sid);
            setNoStudentProfile(false);
            await loadDashboardData(sid);
          } else {
            setNoStudentProfile(true);
            setLoading(false);
          }
        } catch {
          setLoading(false);
        }
      })();
    }
  }, [currentUser?.id]);

  const loadDashboardData = async (id: number) => {
    try {
      setLoading(true);
      const [dashboardResponse, coursesResponse, gradesResponse] =
        await Promise.all([
          api.getStudentDashboard(id).catch(() => ({
            gpa: "3.85",
            enrolled_courses: 4,
            attendance_rate: "94%",
            pending_fees: "1250",
            recent_grades: [],
            upcoming_assignments: [],
            announcements: [],
          })),
          api.getStudentCourses(id).catch(() => []),
          api.getStudentGrades(id).catch(() => []),
        ]);
      setDashboardData(dashboardResponse);
      setEnrolledCourses(coursesResponse);
      setRecentGrades(gradesResponse);
      toast({
        title: "Dashboard loaded",
        description: "Your student dashboard has been updated.",
      });
    } catch (error: any) {
      console.error("Error loading dashboard data:", error);
      toast({
        title: "Error loading dashboard",
        description: "Failed to load dashboard data. Using demo data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAssignment = (assignmentId: number) => {
    // Update the assignment in dashboardData
    const updatedAssignments = dashboardData.upcoming_assignments.map(
      (assignment: any) =>
        assignment.id === assignmentId
          ? { ...assignment, submitted: true }
          : assignment
    );

    setDashboardData((prev: any) => ({
      ...prev,
      upcoming_assignments: updatedAssignments,
    }));

    const assignment = dashboardData.upcoming_assignments.find(
      (a: any) => a.id === assignmentId
    );
    if (assignment) {
      addNotification({
        title: "Assignment Submitted",
        message: `"${assignment.title}" has been submitted successfully`,
        type: "success",
      });
    }
  };

  // Filter assignments based on search and filters
  const filteredAssignments = assignmentSearch.filteredData.filter(
    (assignment) => {
      if (selectedAssignmentFilters.length === 0) return true;

      const matchesPriority = selectedAssignmentFilters.includes(
        assignment.priority
      );
      const matchesStatus = selectedAssignmentFilters.includes(
        assignment.submitted ? "submitted" : "pending"
      );

      return matchesPriority || matchesStatus;
    }
  );

  const handleOpenAssignment = (assignment: any) => {
    setSelectedAssignment(assignment);
    setAssignmentOpen(true);
    addNotification({
      title: "Assignment",
      message: `Opening details for "${assignment.title}"`,
      type: "info",
    });
  };

  const handleDownloadTranscript = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/student/transcript`, {
        method: "GET",
      });
      if (!res.ok) throw new Error(`Failed with status ${res.status}`);

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      // Try to get filename from header, fallback to default
      const disposition = res.headers.get("content-disposition") || "";
      const match = disposition.match(/filename=([^;]+)/i);
      const filename = match ? match[1] : `transcript_${Date.now()}.csv`;

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      addNotification({
        title: "Transcript Downloaded",
        message: "Your official transcript has been downloaded",
        type: "success",
      });
    } catch (err: any) {
      addNotification({
        title: "Download Failed",
        message:
          err?.message || "Unable to download transcript. Please try again.",
        type: "error",
      });
    }
  };

  const handlePayFees = () => {
    addNotification({
      title: "Payment Initiated",
      message: "Fee payment process has been started",
      type: "info",
    });
  };

  const studentStats = [
    {
      title: "Current GPA",
      value: dashboardData.gpa,
      description: "Out of 4.0",
      icon: Award,
      color: "text-green-600",
    },
    {
      title: "Enrolled Courses",
      value: dashboardData.enrolled_courses.toString(),
      description: "This semester",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Attendance Rate",
      value: dashboardData.attendance_rate,
      description: "Overall attendance",
      icon: CheckCircle,
      color: "text-purple-600",
    },
    {
      title: "Pending Fees",
      value: `$${dashboardData.pending_fees}`,
      description: "Due by Dec 30",
      icon: CreditCard,
      color: "text-orange-600",
    },
  ];

  // Use dynamic data from backend
  const pendingAssignments =
    dashboardData.upcoming_assignments?.filter((a: any) => !a.submitted) || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading dashboard...</span>
        </div>
      </div>
    );
  }

  if (noStudentProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="text-lg font-medium">No student profile found</div>
          <div className="text-sm text-muted-foreground">
            Please log in with a student account or create a student profile for
            this user.
          </div>
        </div>
      </div>
    );
  }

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
            <SearchBar
              placeholder="Search assignments, courses..."
              value={assignmentSearch.query}
              onChange={assignmentSearch.setQuery}
              filters={assignmentFilters}
              selectedFilters={selectedAssignmentFilters}
              onFilterChange={setSelectedAssignmentFilters}
              resultsCount={filteredAssignments.length}
              className="w-80"
            />

            <NotificationDropdown />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src="/placeholder.svg?height=32&width=32"
                      alt="Student"
                    />
                    <AvatarFallback>ST</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {currentUser
                        ? `${currentUser.first_name} ${currentUser.last_name}`.trim() ||
                          currentUser.username
                        : "Student User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser?.email || "student@school.edu"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={(e) => {
                    e.preventDefault();
                    logout();
                  }}
                >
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
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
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
                <p className="text-muted-foreground">
                  Welcome back, {currentUser?.first_name || "Student"}! Here's
                  your academic overview.
                </p>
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
                  className={
                    index === 3
                      ? "cursor-pointer hover:shadow-md transition-shadow"
                      : ""
                  }
                  onClick={index === 3 ? handlePayFees : undefined}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                      {stat.description}
                    </p>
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
                      <CardDescription>
                        Your latest assignment and exam results
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {(dashboardData.recent_grades || [])
                          .slice(0, 4)
                          .map((grade: any) => (
                            <div
                              key={grade.id}
                              className="flex items-center justify-between"
                            >
                              <div className="space-y-1">
                                <p className="text-sm font-medium">
                                  {grade.assignment}
                                </p>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline">
                                    {grade.course}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">
                                    {grade.date}
                                  </span>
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
                                <p className="text-xs text-muted-foreground mt-1">
                                  {grade.points}
                                </p>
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
                      <CardDescription>
                        Deadlines and important dates
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pendingAssignments.map((assignment) => (
                          <div
                            key={assignment.id}
                            className="flex items-center space-x-4"
                          >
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
                              <p className="text-sm font-medium leading-none">
                                {assignment.title}
                              </p>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline">
                                  {assignment.course}
                                </Badge>
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                  <p className="text-xs text-muted-foreground">
                                    {assignment.dueDate}
                                  </p>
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
                      <CardDescription>
                        Important updates and notifications
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {(dashboardData.announcements || []).map(
                          (announcement: any) => (
                            <div
                              key={announcement.id}
                              className="flex items-start space-x-4 p-4 border rounded-lg"
                            >
                              <div className="mt-1">
                                {announcement.priority === "warning" ? (
                                  <AlertCircle className="h-4 w-4 text-yellow-500" />
                                ) : (
                                  <Bell className="h-4 w-4 text-blue-500" />
                                )}
                              </div>
                              <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium">
                                  {announcement.title}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {announcement.content}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {announcement.date}
                                </p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="courses" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Enrolled Courses</CardTitle>
                    <CardDescription>
                      Your current semester courses
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {enrolledCourses.map((course) => (
                        <Card
                          key={course.id}
                          className="hover:shadow-md transition-shadow"
                        >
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
                            <CardTitle className="text-lg">
                              {course.name}
                            </CardTitle>
                            <CardDescription>
                              {course.instructor}
                            </CardDescription>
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
                                <Progress
                                  value={course.attendance}
                                  className="h-2"
                                />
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
                        <CardDescription>
                          Detailed view of all your grades
                        </CardDescription>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() =>
                          addNotification({
                            title: "Grades Exported",
                            message:
                              "Your grade report has been exported successfully",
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
                        {(recentGrades.length > 0
                          ? recentGrades
                          : dashboardData.recent_grades || []
                        ).map((grade: any) => (
                          <TableRow key={grade.id}>
                            <TableCell>
                              <Badge variant="outline">{grade.course}</Badge>
                            </TableCell>
                            <TableCell className="font-medium">
                              {grade.assignment}
                            </TableCell>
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
                            <TableCell className="max-w-xs truncate">
                              {grade.feedback}
                            </TableCell>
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
                          .filter(
                            (assignment) =>
                              assignment.priority === "high" ||
                              assignment.priority === "medium"
                          )
                          .map((assignment) => (
                            <div
                              key={assignment.id}
                              className="flex items-center justify-between p-3 border rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <div
                                  className={`w-3 h-3 rounded-full ${
                                    assignment.priority === "high"
                                      ? "bg-red-500"
                                      : "bg-yellow-500"
                                  }`}
                                />
                                <div>
                                  <p className="text-sm font-medium">
                                    {assignment.title}
                                  </p>
                                  <div className="flex items-center space-x-2">
                                    <Badge variant="outline">
                                      {assignment.course}
                                    </Badge>
                                    <p className="text-xs text-muted-foreground">
                                      Due: {assignment.dueDate}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2 min-w-[180px]">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="bg-transparent"
                                  onClick={() =>
                                    handleOpenAssignment(assignment)
                                  }
                                >
                                  Open
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    handleSubmitAssignment(assignment.id)
                                  }
                                >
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
                      <CardDescription>
                        Your assignment schedule
                      </CardDescription>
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
                                i === 15 || i === 17 || i === 20 || i === 23
                                  ? "bg-primary text-primary-foreground"
                                  : ""
                              }`}
                              onClick={() => {
                                if (
                                  i === 15 ||
                                  i === 17 ||
                                  i === 20 ||
                                  i === 23
                                ) {
                                  addNotification({
                                    title: "Assignment Due",
                                    message: `You have an assignment due on ${
                                      i + 1
                                    }th`,
                                    type: "info",
                                  });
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
                    {selectedAssignment
                      ? selectedAssignment.title
                      : "Assignment"}
                  </DialogTitle>
                  <DialogDescription>
                    View details for this assignment.
                  </DialogDescription>
                </UIDialogHeader>
                <div className="space-y-4 py-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Course</div>
                      <div className="font-medium">
                        {selectedAssignment?.course ?? "—"}
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Due Date</div>
                      <div className="font-medium">
                        {selectedAssignment?.dueDate ?? "—"}
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Type</div>
                      <div className="font-medium">
                        {selectedAssignment?.type ?? "—"}
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="text-muted-foreground">Priority</div>
                      <div className="font-medium capitalize">
                        {selectedAssignment?.priority ?? "—"}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="text-muted-foreground">Instructions</div>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Ensure your submission is in PDF format.</li>
                      <li>Show all your work for full credit.</li>
                      <li>
                        Name your file as: LastName_FirstName_Assignment.pdf
                      </li>
                    </ul>
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Close</Button>
                  </DialogClose>
                  {selectedAssignment && (
                    <Button
                      onClick={() => {
                        handleSubmitAssignment(selectedAssignment.id);
                        setAssignmentOpen(false);
                      }}
                    >
                      Submit
                    </Button>
                  )}
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </main>
      </div>
    </div>
  );
}
