"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { useNotificationStore } from "@/lib/store";
import { api } from "@/lib/api";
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
  Award,
} from "lucide-react";

export default function StudentAssignmentsPage() {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const addNotification = useNotificationStore((s) => s.addNotification);

  const handleOpen = (item: any) => {
    setSelected(item);
    setOpen(true);
  };

  const handleSubmit = (id: number) => {
    // Placeholder client-side success; wire to a submission endpoint if available
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "Submitted", progress: 100 } : a
      )
    );
    const a = assignments.find((a) => a.id === id);
    addNotification?.({
      title: "Assignment Submitted",
      message: a
        ? `"${a.title}" has been submitted successfully`
        : "Assignment submitted",
      type: "success",
    });
    setOpen(false);
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await api.listAssignments();
        if (!mounted) return;
        // Map backend fields to UI shape; backend has title, course (string), due_date
        const mapped = data.map((d: any, idx: number) => ({
          id: d.id,
          course: d.course || "",
          code: d.course?.toUpperCase?.().slice(0, 6) || "COURSE",
          title: d.title,
          due: d.due_date || "",
          status: "Not Started",
          progress: 0,
        }));
        setAssignments(mapped);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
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
                  alt="Student"
                />
                <AvatarFallback>ST</AvatarFallback>
              </Avatar>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 border-r border-border bg-card">
          <nav className="space-y-2 p-4">
            <Link href="/student">
              <Button variant="ghost" className="w-full justify-start">
                <Award className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/student/my-courses">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                My Courses
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <FileText className="mr-2 h-4 w-4" />
              Assignments
            </Button>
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

        <main className="flex-1 p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Assignments</h1>
                <p className="text-muted-foreground">
                  View and track your assignment progress
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading && (
                <div className="text-sm text-muted-foreground">
                  Loading assignments...
                </div>
              )}
              {assignments.map((assignment) => (
                <Card
                  key={assignment.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{assignment.code}</Badge>
                      <Badge
                        variant={
                          assignment.progress === 100
                            ? "default"
                            : assignment.progress > 0
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {assignment.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">
                      {assignment.title}
                    </CardTitle>
                    <CardDescription>{assignment.course}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm">Due: {assignment.due}</div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{assignment.progress}%</span>
                        </div>
                        <Progress value={assignment.progress} className="h-2" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleOpen(assignment)}
                        >
                          Open
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full bg-transparent"
                          onClick={() => handleSubmit(assignment.id)}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
      {/* Assignment Detail Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <UIDialogHeader>
            <DialogTitle>
              {selected ? selected.title : "Assignment"}
            </DialogTitle>
            <DialogDescription>
              Review assignment details and submit.
            </DialogDescription>
          </UIDialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Course</div>
                <div className="font-medium">{selected?.course ?? "—"}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Code</div>
                <div className="font-medium">{selected?.code ?? "—"}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Due</div>
                <div className="font-medium">{selected?.due ?? "—"}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Status</div>
                <div className="font-medium">{selected?.status ?? "—"}</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="text-muted-foreground">Instructions</div>
              <ul className="list-disc pl-5 space-y-1">
                <li>Ensure your submission is in PDF format.</li>
                <li>Show all your work for full credit.</li>
                <li>
                  Name your file as: LastName_FirstName_
                  <span className="italic">{selected?.code ?? "COURSE"}</span>
                  .pdf
                </li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
            {selected && (
              <Button onClick={() => handleSubmit(selected.id)}>Submit</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
