"use client";

import { useEffect, useState } from "react";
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
import {
  Users,
  GraduationCap,
  Search,
  Plus,
  MoreHorizontal,
  Bell,
  Settings,
  LogOut,
  School,
  Calendar,
  BarChart3,
  DollarSign,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { AddCourseDialog } from "@/components/add-course-dialog";
import { useCourseStore } from "@/lib/store";
import { api } from "@/lib/api";

export default function AcademicManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const courses = useCourseStore((s) => s.courses);
  const setCourses = useCourseStore((s) => s.setCourses);

  useEffect(() => {
    (async () => {
      try {
        const list = await api.listCourses();
        // Normalize minimal fields if needed
        setCourses(list as any);
      } catch (e) {
        // silent fallback to existing store
      }
    })();
  }, [setCourses]);

  const departments = [
    {
      id: 1,
      name: "Mathematics",
      hod: "Dr. Robert Smith",
      faculty: 12,
      courses: 15,
      students: 340,
    },
    {
      id: 2,
      name: "Computer Science",
      hod: "Prof. Lisa Johnson",
      faculty: 8,
      courses: 12,
      students: 280,
    },
    {
      id: 3,
      name: "English",
      hod: "Dr. Emily Davis",
      faculty: 10,
      courses: 18,
      students: 420,
    },
  ];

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
            <Badge variant="secondary">Admin Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search courses, departments..."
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
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src="/placeholder.svg?height=32&width=32"
                      alt="Admin"
                    />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Admin User
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      admin@school.edu
                    </p>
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
            <Link href="/admin">
              <Button variant="ghost" className="w-full justify-start">
                <BarChart3 className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/admin/user-management">
              <Button variant="ghost" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                User Management
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <School className="mr-2 h-4 w-4" />
              Academic Management
            </Button>
            <Link href="/admin/academic-calendar">
              <Button variant="ghost" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Academic Calendar
              </Button>
            </Link>
            <Link href="/admin/financial-reports">
              <Button variant="ghost" className="w-full justify-start">
                <DollarSign className="mr-2 h-4 w-4" />
                Financial Reports
              </Button>
            </Link>
            <Link href="/admin/system-settings">
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" />
                System Settings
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
                <h1 className="text-3xl font-bold">Academic Management</h1>
                <p className="text-muted-foreground">
                  Manage courses, departments, and academic programs
                </p>
              </div>
              <AddCourseDialog />
            </div>

            {/* Tabs */}
            <Tabs defaultValue="courses" className="space-y-4">
              <TabsList>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="departments">Departments</TabsTrigger>
                <TabsTrigger value="programs">Programs</TabsTrigger>
              </TabsList>

              <TabsContent value="courses" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Management</CardTitle>
                    <CardDescription>
                      Manage all courses in the system
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Course</TableHead>
                          <TableHead>Code</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Instructor</TableHead>
                          <TableHead>Students</TableHead>
                          <TableHead>Credits</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {courses.map((course) => (
                          <TableRow key={course.id}>
                            <TableCell className="font-medium">
                              {course.name}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{course.code}</Badge>
                            </TableCell>
                            <TableCell>{course.department}</TableCell>
                            <TableCell>{course.instructor}</TableCell>
                            <TableCell>{course.students}</TableCell>
                            <TableCell>{course.credits}</TableCell>
                            <TableCell>
                              <Badge variant="default">{course.status}</Badge>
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
                                    Edit Course
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Assign Instructor
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-destructive">
                                    Delete Course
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

              <TabsContent value="departments" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Department Management</CardTitle>
                    <CardDescription>
                      Manage academic departments
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {departments.map((dept) => (
                        <Card key={dept.id}>
                          <CardHeader>
                            <CardTitle className="text-lg">
                              {dept.name}
                            </CardTitle>
                            <CardDescription>Head: {dept.hod}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Faculty:</span>
                                <span>{dept.faculty}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Courses:</span>
                                <span>{dept.courses}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Students:</span>
                                <span>{dept.students}</span>
                              </div>
                            </div>
                            <Button
                              className="w-full mt-4 bg-transparent"
                              variant="outline"
                            >
                              Manage Department
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="programs" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Academic Programs</CardTitle>
                    <CardDescription>
                      Manage degree programs and curricula
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">
                        No Programs Yet
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Create your first academic program to get started.
                      </p>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Program
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
