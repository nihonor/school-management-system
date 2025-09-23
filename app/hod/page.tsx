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
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  Search,
  Plus,
  FileText,
  CheckCircle,
  TrendingUp,
  Award,
  BarChart3,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useNotificationStore } from "@/lib/store";
import { api } from "@/lib/api";
import Dashboard from "./dashboard";

export default function HODPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  
  // Mock data for the dashboard
  const approvals = [
    {
      id: 1,
      type: "Course Material",
      title: "New Calculus Textbook Request",
      teacher: "Prof. Emily Davis",
      date: "Dec 16, 2024",
      priority: "medium" as const,
      status: "pending" as const,
    },
    {
      id: 2,
      type: "Grade Change",
      title: "Student Grade Adjustment - MATH301",
      teacher: "Prof. Sarah Johnson",
      date: "Dec 15, 2024",
      priority: "high" as const,
      status: "pending" as const,
    },
    {
      id: 3,
      type: "Leave Request",
      title: "Medical Leave Application",
      teacher: "Dr. Robert Wilson",
      date: "Dec 14, 2024",
      priority: "high" as const,
      status: "pending" as const,
    },
  ];
  
  const departmentStats = [
    {
      title: "Department Teachers",
      value: "24",
      description: "Active faculty members",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Total Students",
      value: "486",
      description: "Enrolled in department",
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "Active Courses",
      value: "18",
      description: "This semester",
      icon: BookOpen,
      color: "text-purple-600",
    },
    {
      title: "Department Rating",
      value: "4.7/5",
      description: "Student satisfaction",
      icon: Award,
      color: "text-yellow-600",
    },
  ];
  
  const recentActivities = [
    {
      id: 1,
      title: "New faculty orientation",
      date: "10 minutes ago",
      type: "Event",
      icon: Clock,
    },
    {
      id: 2,
      title: "Curriculum update required",
      date: "2 hours ago",
      type: "Alert",
      icon: AlertCircle,
    },
    {
      id: 3,
      title: "Monthly report generated",
      date: "1 day ago",
      type: "Report",
      icon: FileText,
    },
  ];

  const addNotification = useNotificationStore((state) => state.addNotification);

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      addNotification({
        title: "Report Generated",
        message: "Department report has been generated successfully",
        type: "success",
      });
    } catch (err: any) {
      addNotification({
        title: "Report Generation Failed",
        message: `Error generating report: ${err?.message || "Unknown error"}`,
        type: "error",
      });
    } finally {
      setIsGeneratingReport(false);
    }
  };
  
  const handleApproveRequest = (id: number) => {
    // In a real app, this would be an API call
    addNotification({
      title: "Request Approved",
      message: `Approval request #${id} has been approved`,
      type: "success",
    });
  };
  
  const handleRejectRequest = (id: number) => {
    // In a real app, this would be an API call
    addNotification({
      title: "Request Rejected",
      message: `Approval request #${id} has been rejected`,
      type: "warning",
    });
  };

  const departmentCourses = [
    {
      id: 1,
      name: "Advanced Mathematics",
      code: "MATH301",
      instructor: "Prof. Sarah Johnson",
      students: 32,
      capacity: 35,
      completion: 75,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Statistics & Probability",
      code: "MATH250",
      instructor: "Dr. Michael Chen",
      students: 28,
      capacity: 30,
      completion: 60,
      rating: 4.6,
    },
    {
      id: 3,
      name: "Calculus I",
      code: "MATH201",
      instructor: "Prof. Emily Davis",
      students: 35,
      capacity: 35,
      completion: 45,
      rating: 4.9,
    },
    {
      id: 4,
      name: "Linear Algebra",
      code: "MATH350",
      instructor: "Dr. Robert Wilson",
      students: 25,
      capacity: 30,
      completion: 80,
      rating: 4.5,
    },
  ];

  const departmentReports = [
    {
      id: 1,
      title: "Monthly Performance Report",
      description: "Department performance metrics for November 2024",
      date: "Dec 1, 2024",
      type: "Performance",
      status: "Generated",
    },
    {
      id: 2,
      title: "Student Attendance Analysis",
      description: "Comprehensive attendance report across all courses",
      date: "Nov 28, 2024",
      type: "Attendance",
      status: "Generated",
    },
    {
      id: 3,
      title: "Faculty Evaluation Summary",
      description: "Quarterly faculty performance evaluation",
      date: "Nov 25, 2024",
      type: "Evaluation",
      status: "Generated",
    },
    {
      id: 4,
      title: "Course Completion Report",
      description: "Semester course completion statistics",
      date: "Nov 20, 2024",
      type: "Academic",
      status: "Generated",
    },
  ];

  const pendingApprovals = approvals.filter((a) => a.status === "pending");

  return <Dashboard />;
}
