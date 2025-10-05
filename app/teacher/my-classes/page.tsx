"use client";

import { useState } from "react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader as UIDialogHeader,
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
  Bell,
  Settings,
  LogOut,
  FileText,
  CheckCircle,
  Upload,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function MyClasses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [addClassOpen, setAddClassOpen] = useState(false);
  const [newClass, setNewClass] = useState({
    name: "",
    code: "",
    students: 0,
    schedule: "",
    room: "",
    progress: 0,
    semester: "",
    nextClass: "",
  });

  const [myClasses, setMyClasses] = useState([
    {
      id: 1,
      name: "Mathematics - Algebra II",
      code: "MATH201",
      students: 32,
      schedule: "Mon, Wed, Fri - 9:00 AM",
      room: "Room 204",
      progress: 75,
      semester: "Fall 2024",
      nextClass: "Tomorrow 9:00 AM",
    },
    {
      id: 2,
      name: "Mathematics - Calculus I",
      code: "MATH301",
      students: 28,
      schedule: "Tue, Thu - 11:00 AM",
      room: "Room 204",
      progress: 60,
      semester: "Fall 2024",
      nextClass: "Today 11:00 AM",
    },
    {
      id: 3,
      name: "Mathematics - Statistics",
      code: "MATH250",
      students: 35,
      schedule: "Mon, Wed - 2:00 PM",
      room: "Room 206",
      progress: 45,
      semester: "Fall 2024",
      nextClass: "Wednesday 2:00 PM",
    },
  ]);

  const handleAddClass = () => {
    if (!newClass.name || !newClass.code) {
      // Minimal inline validation; could use a toast/notification if available
      alert("Please provide at least Class Name and Class Code");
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
      semester: newClass.semester || "TBD",
      nextClass: newClass.nextClass || "TBD",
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
      semester: "",
      nextClass: "",
    });
  };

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
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search classes..."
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
                      Prof. Sarah Johnson
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      Mathematics Department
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
            <Link href="/teacher">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <Users className="mr-2 h-4 w-4" />
              My Classes
            </Button>
            <Link href="/teacher/assignments">
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Assignments
              </Button>
            </Link>
            <Link href="/teacher/attendance">
              <Button variant="ghost" className="w-full justify-start">
                <CheckCircle className="mr-2 h-4 w-4" />
                Attendance
              </Button>
            </Link>
            <Link href="/teacher/schedule">
              <Button variant="ghost" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule
              </Button>
            </Link>
            <Link href="/teacher/resources">
              <Button variant="ghost" className="w-full justify-start">
                <Upload className="mr-2 h-4 w-4" />
                Resources
              </Button>
            </Link>
            <Link href="/teacher/settings">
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
                <h1 className="text-3xl font-bold">My Classes</h1>
                <p className="text-muted-foreground">
                  Manage your classes and course content
                </p>
              </div>
              <Dialog open={addClassOpen} onOpenChange={setAddClassOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setAddClassOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Class
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <UIDialogHeader>
                    <DialogTitle>Add New Class</DialogTitle>
                    <DialogDescription>
                      Fill in the details below to add a new class.
                    </DialogDescription>
                  </UIDialogHeader>
                  <div className="space-y-4 py-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="class-name">Class Name</Label>
                        <Input
                          id="class-name"
                          placeholder="e.g., Mathematics - Algebra II"
                          value={newClass.name}
                          onChange={(e) =>
                            setNewClass({ ...newClass, name: e.target.value })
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
                            setNewClass({ ...newClass, room: e.target.value })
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
                      <div className="space-y-2">
                        <Label htmlFor="semester">Semester</Label>
                        <Input
                          id="semester"
                          placeholder="e.g., Fall 2024"
                          value={newClass.semester}
                          onChange={(e) =>
                            setNewClass({
                              ...newClass,
                              semester: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="next-class">Next Class</Label>
                        <Input
                          id="next-class"
                          placeholder="e.g., Tomorrow 9:00 AM"
                          value={newClass.nextClass}
                          onChange={(e) =>
                            setNewClass({
                              ...newClass,
                              nextClass: e.target.value,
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

            {/* Classes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myClasses.map((classItem) => (
                <Card
                  key={classItem.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{classItem.code}</Badge>
                      <DropdownMenu
                        onOpenChange={(o) =>
                          console.log("class actions open:", o)
                        }
                      >
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="relative z-50 pointer-events-auto p-0 h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          side="bottom"
                          sideOffset={8}
                          className="!fixed"
                          forceMount
                        >
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Take Attendance</DropdownMenuItem>
                          <DropdownMenuItem>Upload Resources</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>Edit Class</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <CardTitle className="text-lg">{classItem.name}</CardTitle>
                    <CardDescription>{classItem.semester}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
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
                        <div className="flex items-center">
                          <Clock className="mr-2 h-4 w-4" />
                          Next: {classItem.nextClass}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Course Progress</span>
                          <span>{classItem.progress}%</span>
                        </div>
                        <Progress value={classItem.progress} className="h-2" />
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" className="flex-1">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Attendance
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 bg-transparent"
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          Assignments
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common class management tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex-col bg-transparent"
                  >
                    <CheckCircle className="h-6 w-6 mb-2" />
                    Take Attendance
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col bg-transparent"
                  >
                    <FileText className="h-6 w-6 mb-2" />
                    Create Assignment
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col bg-transparent"
                  >
                    <Upload className="h-6 w-6 mb-2" />
                    Upload Resource
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col bg-transparent"
                  >
                    <Calendar className="h-6 w-6 mb-2" />
                    Schedule Class
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
