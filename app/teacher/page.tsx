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
import { Label } from "@/components/ui/label";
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
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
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
  Clock,
  Upload,
  Download,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNotificationStore } from "@/lib/store";
import { api, setAuthToken } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useStudentSearch } from "@/hooks/use-search";
import { SearchBar } from "@/components/search-bar";
import { NotificationDropdown } from "@/components/notification-dropdown";

export default function TeacherDashboard() {
  const [addClassOpen, setAddClassOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [teacherId, setTeacherId] = useState<number | null>(null);

  // Dashboard data states
  const [dashboardData, setDashboardData] = useState<any>({
    total_classes: 0,
    total_students: 0,
    pending_assignments: 0,
    attendance_rate: "0%",
    my_classes: [],
    recent_students: [],
    upcoming_tasks: [],
  });
  const [myClasses, setMyClasses] = useState<any[]>([]);
  const [recentStudents, setRecentStudents] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);

  const [newClass, setNewClass] = useState({
    name: "",
    code: "",
    students: 0,
    schedule: "",
    room: "",
    progress: 0,
  });

  const router = useRouter();
  const { toast } = useToast();
  const { user: currentUser, logout, requireAuth } = useAuth();
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );

  // Enhanced search for students
  const studentSearch = useStudentSearch(recentStudents);
  const studentFilters = [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "High Performance", value: "high" },
    { label: "Needs Attention", value: "low" },
  ];
  const [selectedStudentFilters, setSelectedStudentFilters] = useState<
    string[]
  >([]);

  const handleCompleteTask = (taskId: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: true } : task
      )
    );

    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      addNotification({
        title: "Task Completed",
        message: `"${task.title}" has been marked as completed`,
        type: "success",
      });
    }
  };

  const handleTakeAttendance = (classCode: string) => {
    addNotification({
      title: "Attendance Started",
      message: `Attendance session started for ${classCode}`,
      type: "info",
    });
  };

  const handleCreateAssignment = async () => {
    try {
      await api.createAssignment({
        title: "New Assignment",
        course: "MATH201",
      });
      addNotification({
        title: "Assignment Created",
        message: "New assignment has been created successfully",
        type: "success",
      });
    } catch (err: any) {
      addNotification({
        title: "Assignment Created (Local)",
        message: `Backend not reachable. ${err?.message ?? ""}`,
        type: "info",
      });
    }
  };

  // Filter students based on search and filters
  const filteredStudents = studentSearch.filteredData.filter((student) => {
    if (selectedStudentFilters.length === 0) return true;
    return selectedStudentFilters.includes(student.status);
  });

  const teacherStats = [
    {
      title: "My Classes",
      value: dashboardData.total_classes.toString(),
      description: "Active classes this semester",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Total Students",
      value: dashboardData.total_students.toString(),
      description: "Students across all classes",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Assignments",
      value: dashboardData.pending_assignments.toString(),
      description: "Pending grading",
      icon: FileText,
      color: "text-orange-600",
    },
    {
      title: "Attendance Rate",
      value: dashboardData.attendance_rate,
      description: "Average class attendance",
      icon: CheckCircle,
      color: "text-purple-600",
    },
  ];

  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (hasLoadedRef.current) return;
    // Check authentication
    if (!requireAuth(["teacher"])) return;

    if (currentUser?.id) {
      hasLoadedRef.current = true;
      setTeacherId(currentUser.id);
      loadDashboardData(currentUser.id);
    }
  }, [currentUser?.id]);

  const loadDashboardData = async (id: number) => {
    try {
      setLoading(true);

      // Load dashboard data in parallel
      const [dashboardResponse, classesResponse, studentsResponse] =
        await Promise.all([
          api.getTeacherDashboard(id).catch(() => ({
            total_classes: 6,
            total_students: 184,
            pending_assignments: 3,
            attendance_rate: "92%",
            my_classes: [],
            recent_students: [],
            upcoming_tasks: [],
          })),
          api.getTeacherClasses(id).catch(() => []),
          api.getTeacherStudents(id).catch(() => []),
        ]);

      // Normalize classes to UI shape from backend
      const rawClasses = (
        dashboardResponse.my_classes?.length
          ? dashboardResponse.my_classes
          : classesResponse
      ) as any[];
      const normalizedClasses = (rawClasses || []).map((c) => ({
        id: c.id,
        name: c.name || c.title || c.course?.title || "",
        code: c.code || c.course?.code || "",
        students: c.students ?? c.students_count ?? c.studentsInCourse ?? 0,
        schedule: c.schedule || c.schedule_text || c.section || "TBD",
        room: c.room || c.location || "TBD",
        progress: typeof c.progress === "number" ? c.progress : 0,
      }));

      // Students are already close to UI shape in backend
      const normalizedStudents = (
        dashboardResponse.recent_students?.length
          ? dashboardResponse.recent_students
          : studentsResponse
      ) as any[];

      setDashboardData(dashboardResponse);
      setMyClasses(normalizedClasses);
      setRecentStudents(normalizedStudents || []);
      setTasks(dashboardResponse.upcoming_tasks || []);

      toast({
        title: "Dashboard loaded",
        description: "Your teacher dashboard has been updated.",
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

  const handleAddClass = () => {
    if (!newClass.name || !newClass.code) {
      addNotification({
        title: "Missing Information",
        message: "Please provide at least Class Name and Code.",
        type: "error",
      });
      return;
    }
    const toAdd = {
      id: Date.now(),
      name: newClass.name,
      code: newClass.code,
      students: Number(newClass.students) || 0,
      schedule: newClass.schedule || "TBD",
      room: newClass.room || "TBD",
      progress: Number(newClass.progress) || 0,
    };
    setMyClasses((prev) => [toAdd, ...prev]);
    setAddClassOpen(false);
    setNewClass({
      name: "",
      code: "",
      students: 0,
      schedule: "",
      room: "",
      progress: 0,
    });
    addNotification({
      title: "Class Added",
      message: `Class ${toAdd.code} - ${toAdd.name} has been added`,
      type: "success",
    });
  };

  const fallbackRecentStudents = [
    {
      id: 1,
      name: "Alice Johnson",
      studentId: "STU001",
      class: "MATH201",
      lastAttendance: "Present",
      grade: "A-",
      status: "active",
    },
    {
      id: 2,
      name: "Bob Smith",
      studentId: "STU002",
      class: "MATH301",
      lastAttendance: "Absent",
      grade: "B+",
      status: "warning",
    },
    {
      id: 3,
      name: "Carol Davis",
      studentId: "STU003",
      class: "MATH201",
      lastAttendance: "Present",
      grade: "A",
      status: "active",
    },
    {
      id: 4,
      name: "David Wilson",
      studentId: "STU004",
      class: "MATH250",
      lastAttendance: "Present",
      grade: "B",
      status: "active",
    },
  ];

  const activeTasks = tasks.filter((task) => !task.completed);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-medium">
            Loading Teacher Dashboard...
          </div>
          <div className="text-sm text-muted-foreground">
            Fetching data from backend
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
            <Badge variant="secondary">Teacher Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <SearchBar
              placeholder="Search students, classes..."
              value={studentSearch.query}
              onChange={studentSearch.setQuery}
              filters={studentFilters}
              selectedFilters={selectedStudentFilters}
              onFilterChange={setSelectedStudentFilters}
              resultsCount={studentSearch.filteredData.length}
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
                      alt="Teacher"
                    />
                    <AvatarFallback>TC</AvatarFallback>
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
                        : "Teacher User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser?.department || "Department"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>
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
              <BookOpen className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Link href="/teacher/my-classes">
              <Button variant="ghost" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                My Classes
              </Button>
            </Link>
            <Button variant="ghost" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Assignments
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
              <Upload className="mr-2 h-4 w-4" />
              Resources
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
                <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, {currentUser?.first_name || "Professor"}! Here's
                  your teaching overview.
                </p>
              </div>
              <Button onClick={handleCreateAssignment}>
                <Plus className="mr-2 h-4 w-4" />
                Create Assignment
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teacherStats.map((stat, index) => (
                <Card key={index}>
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
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="classes">My Classes</TabsTrigger>
                <TabsTrigger value="students">Students</TabsTrigger>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* My Classes Overview */}
                  <Card>
                    <CardHeader>
                      <CardTitle>My Classes</CardTitle>
                      <CardDescription>
                        Current semester classes and progress
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {myClasses.map((classItem) => (
                          <div key={classItem.id} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium">
                                  {classItem.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {classItem.students} students •{" "}
                                  {classItem.schedule}
                                </p>
                              </div>
                              <Badge variant="outline">{classItem.code}</Badge>
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span>Course Progress</span>
                                <span>{classItem.progress}%</span>
                              </div>
                              <Progress
                                value={classItem.progress}
                                className="h-2"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Upcoming Tasks */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Tasks</CardTitle>
                      <CardDescription>
                        Your pending tasks and deadlines
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {(tasks.filter((task) => !task.completed) || []).map(
                          (task) => (
                            <div
                              key={task.id}
                              className="flex items-center space-x-4"
                            >
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  task.priority === "high"
                                    ? "bg-red-500"
                                    : task.priority === "medium"
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                                }`}
                              />
                              <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">
                                  {task.title}
                                </p>
                                <div className="flex items-center space-x-2">
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                  <p className="text-xs text-muted-foreground">
                                    {task.dueDate}
                                  </p>
                                </div>
                              </div>
                              <Badge
                                variant={
                                  task.priority === "high"
                                    ? "destructive"
                                    : task.priority === "medium"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {task.priority}
                              </Badge>
                            </div>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="classes" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Class Management</CardTitle>
                        <CardDescription>
                          Manage your classes and course content
                        </CardDescription>
                      </div>
                      <Dialog
                        open={addClassOpen}
                        onOpenChange={setAddClassOpen}
                      >
                        <DialogTrigger asChild>
                          <Button onClick={() => setAddClassOpen(true)}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Class
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add New Class</DialogTitle>
                            <DialogDescription>
                              Fill in the details below to add a new class to
                              your schedule.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-2">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="class-name">Class Name</Label>
                                <Input
                                  id="class-name"
                                  placeholder="e.g., Mathematics - Algebra II"
                                  value={newClass.name}
                                  onChange={(e) =>
                                    setNewClass({
                                      ...newClass,
                                      name: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="class-code">Class Code</Label>
                                <Input
                                  id="class-code"
                                  placeholder="e.g., MATH201"
                                  value={newClass.code}
                                  onChange={(e) =>
                                    setNewClass({
                                      ...newClass,
                                      code: e.target.value.toUpperCase(),
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="schedule">Schedule</Label>
                                <Input
                                  id="schedule"
                                  placeholder="e.g., Mon, Wed, Fri - 9:00 AM"
                                  value={newClass.schedule}
                                  onChange={(e) =>
                                    setNewClass({
                                      ...newClass,
                                      schedule: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="room">Room</Label>
                                <Input
                                  id="room"
                                  placeholder="e.g., Room 204"
                                  value={newClass.room}
                                  onChange={(e) =>
                                    setNewClass({
                                      ...newClass,
                                      room: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="students">Students</Label>
                                <Input
                                  id="students"
                                  type="number"
                                  min={0}
                                  value={newClass.students}
                                  onChange={(e) =>
                                    setNewClass({
                                      ...newClass,
                                      students: Number(e.target.value),
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="progress">Progress (%)</Label>
                                <Input
                                  id="progress"
                                  type="number"
                                  min={0}
                                  max={100}
                                  value={newClass.progress}
                                  onChange={(e) =>
                                    setNewClass({
                                      ...newClass,
                                      progress: Math.min(
                                        100,
                                        Math.max(0, Number(e.target.value))
                                      ),
                                    })
                                  }
                                />
                              </div>
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button onClick={handleAddClass}>Save</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {myClasses.map((classItem) => (
                        <Card
                          key={classItem.id}
                          className="hover:shadow-md transition-shadow"
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline">{classItem.code}</Badge>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                  <DropdownMenuItem>
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() =>
                                      handleTakeAttendance(classItem.code)
                                    }
                                  >
                                    Take Attendance
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Upload Resources
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    Edit Class
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                            <CardTitle className="text-lg">
                              {classItem.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <Users className="mr-2 h-4 w-4" />
                                {classItem.students} students
                              </div>
                              <div className="flex items-center">
                                <Calendar className="mr-2 h-4 w-4" />
                                {classItem.schedule}
                              </div>
                              <div className="flex items-center">
                                <BookOpen className="mr-2 h-4 w-4" />
                                {classItem.room}
                              </div>
                            </div>
                            <div className="mt-4 space-y-2">
                              <div className="flex justify-between text-xs">
                                <span>Progress</span>
                                <span>{classItem.progress}%</span>
                              </div>
                              <Progress
                                value={classItem.progress}
                                className="h-2"
                              />
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="students" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Student Management</CardTitle>
                        <CardDescription>
                          View and manage your students
                        </CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline">
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </Button>
                        <Button>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Student
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student</TableHead>
                          <TableHead>Student ID</TableHead>
                          <TableHead>Class</TableHead>
                          <TableHead>Last Attendance</TableHead>
                          <TableHead>Current Grade</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {(recentStudents.length
                          ? recentStudents
                          : fallbackRecentStudents
                        ).map((student) => (
                          <TableRow key={student.id}>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback>
                                    {student.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-medium">
                                  {student.name}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>{student.studentId}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{student.class}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  student.lastAttendance === "Present"
                                    ? "default"
                                    : "destructive"
                                }
                              >
                                {student.lastAttendance}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">{student.grade}</Badge>
                            </TableCell>
                            <TableCell>
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  student.status === "active"
                                    ? "bg-green-500"
                                    : "bg-yellow-500"
                                }`}
                              />
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    className="h-8 w-8 p-0"
                                  >
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    View Profile
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Grade Assignment
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Send Message
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    View Attendance
                                  </DropdownMenuItem>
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

              <TabsContent value="tasks" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Pending Tasks</CardTitle>
                      <CardDescription>
                        Tasks that need your attention
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {(
                          tasks.filter(
                            (task) =>
                              !task.completed &&
                              (task.priority === "high" ||
                                task.priority === "medium")
                          ) || []
                        ).map((task) => (
                          <div
                            key={task.id}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div className="flex items-center space-x-3">
                              <div
                                className={`w-3 h-3 rounded-full ${
                                  task.priority === "high"
                                    ? "bg-red-500"
                                    : "bg-yellow-500"
                                }`}
                              />
                              <div>
                                <p className="text-sm font-medium">
                                  {task.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Due: {task.dueDate}
                                </p>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => handleCompleteTask(task.id)}
                            >
                              Complete
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                      <CardDescription>Common teaching tasks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <Button
                          variant="outline"
                          className="h-20 flex-col bg-transparent"
                          onClick={() =>
                            addNotification({
                              title: "Attendance Session",
                              message: "Attendance taking session started",
                              type: "info",
                            })
                          }
                        >
                          <CheckCircle className="h-6 w-6 mb-2" />
                          Take Attendance
                        </Button>
                        <Button
                          variant="outline"
                          className="h-20 flex-col bg-transparent"
                          onClick={() =>
                            addNotification({
                              title: "Grading Started",
                              message: "Assignment grading session started",
                              type: "info",
                            })
                          }
                        >
                          <FileText className="h-6 w-6 mb-2" />
                          Grade Assignment
                        </Button>
                        <Button
                          variant="outline"
                          className="h-20 flex-col bg-transparent"
                          onClick={() =>
                            addNotification({
                              title: "Resource Uploaded",
                              message:
                                "New resource has been uploaded successfully",
                              type: "success",
                            })
                          }
                        >
                          <Upload className="h-6 w-6 mb-2" />
                          Upload Resource
                        </Button>
                        <Button
                          variant="outline"
                          className="h-20 flex-col bg-transparent"
                          onClick={() =>
                            addNotification({
                              title: "Class Scheduled",
                              message:
                                "New class has been scheduled successfully",
                              type: "success",
                            })
                          }
                        >
                          <Calendar className="h-6 w-6 mb-2" />
                          Schedule Class
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
