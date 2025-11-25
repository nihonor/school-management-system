"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import Link from "next/link";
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

export default function StudentGradesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { user: currentUser } = useAuth();
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const apiMod = await import("@/lib/api");
        const userId = currentUser?.id || 0;
        const students = userId
          ? await apiMod.api.getStudentByUser(userId)
          : [];
        const studentId = students?.[0]?.id || 1;
        const data = await apiMod.api.getStudentGrades(studentId);
        if (!mounted) return;
        setItems(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [currentUser?.id]);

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
              <Input placeholder="Search grades..." className="w-64 pl-10" />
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
            <Link href="/student/assignments">
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Assignments
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <Award className="mr-2 h-4 w-4" />
              Grades
            </Button>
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
            <div>
              <h1 className="text-3xl font-bold">Grades</h1>
              <p className="text-muted-foreground">
                Your course grades and GPA
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {loading && (
                <div className="text-sm text-muted-foreground">
                  Loading grades...
                </div>
              )}
              {items.map((g: any) => (
                <Card key={g.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{g.enrollment}</Badge>
                      <Badge>{g.grade}</Badge>
                    </div>
                    <CardTitle className="text-lg">
                      Enrollment #{g.enrollment}
                    </CardTitle>
                    <CardDescription>Points: {g.points}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      Recorded:{" "}
                      {new Date(g.created_at).toLocaleString?.() || ""}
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
