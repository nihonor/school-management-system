"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  GraduationCap,
  Search,
  Bell,
  Settings as SettingsIcon,
  FileText,
  CheckCircle,
  Calendar,
  BookOpen,
} from "lucide-react";

export default function TeacherAssignmentsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: "",
    course: "",
    due: "",
    submissions: 0,
  });

  const [classes, setClasses] = useState([
    {
      id: 1,
      title: "MATH301 - Problem Set 4",
      course: "Advanced Mathematics",
      due: "Sep 30, 2024",
      submissions: 24,
    },
    {
      id: 2,
      title: "CS101 - Sorting Visualizer",
      course: "Computer Science Fundamentals",
      due: "Oct 3, 2024",
      submissions: 30,
    },
  ]);

  const handleCreateAssignment = () => {
    if (!newAssignment.title || !newAssignment.course || !newAssignment.due) {
      alert("Please fill in Title, Course and Due Date");
      return;
    }
    const toAdd = {
      id: Date.now(),
      title: newAssignment.title,
      course: newAssignment.course,
      due: newAssignment.due,
      submissions: 0,
    };
    setClasses((prev) => [toAdd, ...prev]);
    setCreateOpen(false);
    setNewAssignment({ title: "", course: "", due: "", submissions: 0 });
  };

  return (
    <div className="min-h-screen bg-background">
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
                placeholder="Search assignments..."
                className="w-64 pl-10"
              />
            </div>

            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>

            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src="/placeholder.svg?height=32&width=32"
                  alt="Teacher"
                />
                <AvatarFallback>TC</AvatarFallback>
              </Avatar>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 border-r border-border bg-card">
          <nav className="space-y-2 p-4">
            <Link href="/teacher">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/teacher/my-classes">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                My Classes
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <FileText className="mr-2 h-4 w-4" />
              Assignments
            </Button>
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
                <FileText className="mr-2 h-4 w-4" />
                Resources
              </Button>
            </Link>
            <Link href="/teacher/settings">
              <Button variant="ghost" className="w-full justify-start">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Assignments</h1>
                <p className="text-muted-foreground">
                  Manage and review class assignments
                </p>
              </div>
              <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setCreateOpen(true)}>Create Assignment</Button>
                </DialogTrigger>
                <DialogContent>
                  <UIDialogHeader>
                    <DialogTitle>Create Assignment</DialogTitle>
                    <DialogDescription>
                      Fill in the details below to create a new assignment.
                    </DialogDescription>
                  </UIDialogHeader>
                  <div className="space-y-4 py-2">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g., MATH301 - Problem Set 5"
                        value={newAssignment.title}
                        onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="course">Course</Label>
                      <Input
                        id="course"
                        placeholder="e.g., Advanced Mathematics"
                        value={newAssignment.course}
                        onChange={(e) => setNewAssignment({ ...newAssignment, course: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="due">Due Date</Label>
                      <Input
                        id="due"
                        placeholder="e.g., Oct 10, 2024"
                        value={newAssignment.due}
                        onChange={(e) => setNewAssignment({ ...newAssignment, due: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleCreateAssignment}>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {classes.map((item) => (
                <Card
                  key={item.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{item.course}</Badge>
                      <Badge variant="secondary">Due: {item.due}</Badge>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription>
                      {item.submissions} submissions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex space-x-2">
                      <Link href={`/teacher/assignments/${item.id}`} className="flex-1">
                        <Button size="sm" className="w-full">
                          Open
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-transparent"
                      >
                        Grade
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
