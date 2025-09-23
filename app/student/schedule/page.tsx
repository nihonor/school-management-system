"use client";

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  GraduationCap,
  BookOpen,
  Calendar as CalendarIcon,
  Search,
  Bell,
  Settings as SettingsIcon,
  FileText,
  CheckCircle,
  Award,
  CreditCard,
} from "lucide-react";

export default function StudentSchedulePage() {
  const schedule = [
    {
      id: 1,
      course: "Advanced Mathematics",
      code: "MATH301",
      day: "Mon & Wed",
      time: "10:00 - 11:30",
    },
    {
      id: 2,
      course: "Computer Science Fundamentals",
      code: "CS101",
      day: "Tue & Thu",
      time: "12:00 - 13:30",
    },
    {
      id: 3,
      course: "English Literature",
      code: "ENG201",
      day: "Fri",
      time: "09:00 - 11:00",
    },
  ];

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
              <Input placeholder="Search schedule..." className="w-64 pl-10" />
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
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              Schedule
            </Button>
            <Link href="/student/fees-payments">
              <Button variant="ghost" className="w-full justify-start">
                <CreditCard className="mr-2 h-4 w-4" />
                Fees & Payments
              </Button>
            </Link>
            <Link href="/student/settings">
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
                <h1 className="text-3xl font-bold">Schedule</h1>
                <p className="text-muted-foreground">
                  View your weekly class schedule
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {schedule.map((item) => (
                <Card
                  key={item.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{item.code}</Badge>
                      <Badge variant="secondary">{item.day}</Badge>
                    </div>
                    <CardTitle className="text-lg">{item.course}</CardTitle>
                    <CardDescription>Time: {item.time}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">
                      Location: Main Campus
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
