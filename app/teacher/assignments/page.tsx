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
import { Textarea } from "@/components/ui/textarea";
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
  Search,
  Bell,
  Settings as SettingsIcon,
  FileText,
  CheckCircle,
  Calendar,
  BookOpen,
} from "lucide-react";

export default function TeacherAssignmentsPage() {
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

  // Edit assignment modal state
  const [editOpen, setEditOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any | null>(null);
  const [editData, setEditData] = useState({
    title: "",
    course: "",
    due: "",
    submissions: 0,
    totalMarks: 100,
    description: "",
    instructions: "",
  });

  const handleOpenAssignment = (item: any) => {
    setSelectedAssignment(item);
    setEditData({
      title: item.title ?? "",
      course: item.course ?? "",
      due: item.due ?? "",
      submissions: item.submissions ?? 0,
      totalMarks: item.totalMarks ?? 100,
      description: item.description ?? "",
      instructions: item.instructions ?? "",
    });
    setEditOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedAssignment) return;
    setClasses((prev) =>
      prev.map((it) =>
        it.id === selectedAssignment.id
          ? {
              ...it,
              title: editData.title,
              course: editData.course,
              due: editData.due,
              submissions: editData.submissions,
              totalMarks: editData.totalMarks,
              description: editData.description,
              instructions: editData.instructions,
            }
          : it
      )
    );
    setEditOpen(false);
    setSelectedAssignment(null);
  };

  const handleDeleteAssignment = () => {
    if (!selectedAssignment) return;
    setClasses((prev) => prev.filter((it) => it.id !== selectedAssignment.id));
    setEditOpen(false);
    setSelectedAssignment(null);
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
              <Link href="/teacher/assignments/create">
                <Button>Create Assignment</Button>
              </Link>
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
                    <div className="grid grid-cols-2 gap-2">
                      <Button size="sm" className="w-full" onClick={() => handleOpenAssignment(item)}>
                        Open
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full bg-transparent"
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
      {/* Edit/Open Assignment Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <UIDialogHeader>
            <DialogTitle>{selectedAssignment ? `Edit: ${selectedAssignment.title}` : "Assignment"}</DialogTitle>
            <DialogDescription>View and edit assignment details. Changes will update the list immediately.</DialogDescription>
          </UIDialogHeader>
          <div className="space-y-6 py-2">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-course">Course</Label>
                <Input
                  id="edit-course"
                  value={editData.course}
                  onChange={(e) => setEditData({ ...editData, course: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-due">Due Date</Label>
                <Input
                  id="edit-due"
                  value={editData.due}
                  onChange={(e) => setEditData({ ...editData, due: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-marks">Total Marks</Label>
                <Input
                  id="edit-marks"
                  type="number"
                  min={0}
                  value={editData.totalMarks}
                  onChange={(e) => setEditData({ ...editData, totalMarks: Number(e.target.value) })}
                />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Assignment Details</h3>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  className="min-h-[90px]"
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-instructions">Instructions</Label>
                <Textarea
                  id="edit-instructions"
                  className="min-h-[120px]"
                  value={editData.instructions}
                  onChange={(e) => setEditData({ ...editData, instructions: e.target.value })}
                />
              </div>
            </div>

            {/* Read-only info and actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Submissions</Label>
                <div className="text-sm text-muted-foreground">
                  {editData.submissions} students have submitted their work
                </div>
                <Button variant="outline" size="sm" className="mt-1 w-fit">View All Submissions</Button>
              </div>
              <div className="space-y-2">
                <Label>Actions</Label>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">Download All Submissions</Button>
                  <Button variant="outline" size="sm">Post Grades</Button>
                  <Button variant="destructive" size="sm" onClick={handleDeleteAssignment}>Delete Assignment</Button>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
