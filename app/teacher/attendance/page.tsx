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

export default function TeacherAttendancePage() {
  const classes = [
    {
      id: 1,
      course: "Advanced Mathematics",
      code: "MATH301",
      present: 24,
      total: 26,
    },
    {
      id: 2,
      course: "Computer Science Fundamentals",
      code: "CS101",
      present: 28,
      total: 30,
    },
  ];

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [session, setSession] = useState({
    present: 0,
    total: 0,
    note: "",
  });

  const handleOpenModal = (item: any) => {
    setSelected(item);
    setSession({ present: item.present, total: item.total, note: "" });
    setOpen(true);
  };

  const handleMarkAllPresent = () => {
    setSession((s) => ({ ...s, present: s.total }));
  };

  const handleSaveSession = () => {
    // In a real app, persist via API here. For now, close the modal.
    setOpen(false);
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
              {classes.map((item) => {
                const percentage = Math.round(
                  (item.present / item.total) * 100
                );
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
                          {percentage}% present
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{item.course}</CardTitle>
                      <CardDescription>
                        {item.present}/{item.total} students present
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2">
                        <Button size="sm" className="w-full" onClick={() => handleOpenModal(item)}>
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
              {selected ? `${selected.code} • ${selected.course}` : "Attendance"}
            </DialogTitle>
            <DialogDescription>Review and update attendance for this class.</DialogDescription>
          </UIDialogHeader>
          <div className="space-y-6 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Course</Label>
                <div className="text-sm text-muted-foreground">{selected?.course ?? "—"}</div>
              </div>
              <div className="space-y-1">
                <Label>Code</Label>
                <div className="text-sm text-muted-foreground">{selected?.code ?? "—"}</div>
              </div>
              <div className="space-y-1">
                <Label>Present</Label>
                <div className="text-sm">
                  {session.present} / {session.total}
                </div>
              </div>
              <div className="space-y-1">
                <Label>Status</Label>
                <div className="text-sm text-muted-foreground">
                  {Math.round((session.present / (session.total || 1)) * 100)}% present
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={handleMarkAllPresent}>Mark All Present</Button>
              <Button size="sm" variant="outline">Start Attendance Session</Button>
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
