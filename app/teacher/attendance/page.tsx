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
  DialogClose,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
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

export default function TeacherAttendancePage() {
  const { user: currentUser, requireAuth } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [classes, setClasses] = useState<any[]>([]);

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [session, setSession] = useState<{
    course?: number;
    date: string;
    entries: Array<{ student: number; name: string; status: string }>;
  }>({
    date: new Date().toISOString().slice(0, 10),
    entries: [],
  });

  useEffect(() => {
    if (!requireAuth(["teacher"])) {
      setLoading(false);
      return;
    }
    if (currentUser?.id) {
      loadClasses();
    }
  }, [currentUser?.id]);

  const loadClasses = async () => {
    try {
      setLoading(true);
      if (!currentUser?.id) return;
      const classesData = await api.getTeacherClasses(currentUser.id);
      setClasses(classesData);
    } catch (e: any) {
      toast({
        title: "Failed to load classes",
        description: e?.message || "",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = async (item: any) => {
    try {
      setSelected(item);
      if (!currentUser?.id) return;
      // Use attendance roster endpoint with real course id
      const roster = await api.listCourseRoster(
        item.course_id || item.courseId || item.id
      );
      const students = roster.students || [];
      setSession({
        course: item.course_id || item.courseId || item.id,
        date: new Date().toISOString().slice(0, 10),
        entries: students.map((s: any) => ({
          student: s.id,
          name: s.name,
          status: "absent",
        })),
      });
      setOpen(true);
    } catch (e: any) {
      toast({
        title: "Failed to open attendance",
        description: e?.message || "",
        variant: "destructive",
      });
    }
  };

  const handleMarkAllPresent = () => {
    setSession((s) => ({
      ...s,
      entries: s.entries.map((e) => ({ ...e, status: "present" })),
    }));
  };

  const toggleStatus = (studentId: number) => {
    setSession((s) => ({
      ...s,
      entries: s.entries.map((e) =>
        e.student === studentId
          ? {
              ...e,
              status:
                e.status === "present"
                  ? "absent"
                  : e.status === "absent"
                  ? "excused"
                  : "present",
            }
          : e
      ),
    }));
  };

  const handleSaveSession = async () => {
    try {
      if (!currentUser?.id || !selected) return;
      const entriesPayload = session.entries.map((e) => ({
        student: e.student,
        status: e.status,
      }));
      await api.createAttendanceSession({
        course: selected.course_id || selected.courseId || selected.id,
        taken_by: currentUser.id,
        date: session.date,
        entries: entriesPayload,
      });
      toast({
        title: "Attendance saved",
        description: `${entriesPayload.length} records created.`,
      });
      setOpen(false);
      await loadClasses();
    } catch (e: any) {
      toast({
        title: "Failed to save attendance",
        description: e?.message || "",
        variant: "destructive",
      });
    }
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
              <Input placeholder="Search classes..." className="w-64 pl-10" />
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
            <Link href="/teacher/assignments">
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Assignments
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Attendance
            </Button>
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
                <h1 className="text-3xl font-bold">Attendance</h1>
                <p className="text-muted-foreground">
                  Mark and review attendance
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading && (
                <div className="text-sm text-muted-foreground">
                  Loading classes...
                </div>
              )}
              {classes.map((item) => {
                const percentage =
                  typeof item.progress === "number" ? item.progress : 0;
                return (
                  <Card
                    key={item.id}
                    className="hover:shadow-md transition-shadow"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{item.code}</Badge>
                        <Badge
                          variant={
                            percentage >= 90
                              ? "default"
                              : percentage >= 75
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {percentage}% progress
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">
                        {item.name || item.course}
                      </CardTitle>
                      <CardDescription>{item.schedule}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleOpenModal(item)}
                        >
                          Open
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full bg-transparent"
                        >
                          Mark
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </main>
      </div>
      {/* Attendance Detail Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <UIDialogHeader>
            <DialogTitle>
              {selected
                ? `${selected.code} • ${selected.course}`
                : "Attendance"}
            </DialogTitle>
            <DialogDescription>
              Review and update attendance for this class.
            </DialogDescription>
          </UIDialogHeader>
          <div className="space-y-6 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Course</Label>
                <div className="text-sm text-muted-foreground">
                  {selected?.course ?? "—"}
                </div>
              </div>
              <div className="space-y-1">
                <Label>Code</Label>
                <div className="text-sm text-muted-foreground">
                  {selected?.code ?? "—"}
                </div>
              </div>
              <div className="space-y-1">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={session.date}
                  onChange={(e) =>
                    setSession((s) => ({ ...s, date: e.target.value }))
                  }
                />
              </div>
              <div className="space-y-1">
                <Label>Quick Actions</Label>
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleMarkAllPresent}>
                    Mark All Present
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Roster</Label>
              <div className="grid gap-2 max-h-[260px] overflow-auto">
                {session.entries.map((e) => (
                  <div
                    key={e.student}
                    className="flex items-center justify-between rounded border p-2"
                  >
                    <div className="text-sm">{e.name}</div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={e.status === "present" ? "default" : "outline"}
                        onClick={() => toggleStatus(e.student)}
                      >
                        Present
                      </Button>
                      <Button
                        size="sm"
                        variant={e.status === "absent" ? "default" : "outline"}
                        onClick={() => toggleStatus(e.student)}
                      >
                        Absent
                      </Button>
                      <Button
                        size="sm"
                        variant={e.status === "excused" ? "default" : "outline"}
                        onClick={() => toggleStatus(e.student)}
                      >
                        Excused
                      </Button>
                    </div>
                  </div>
                ))}
                {session.entries.length === 0 && (
                  <div className="text-sm text-muted-foreground">
                    No students found for this class.
                  </div>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
            <Button onClick={handleSaveSession}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
