"use client";

import { useState, useEffect } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { useAuth } from "@/hooks/use-auth";
import { useSearch } from "@/hooks/use-search";
import { SearchBar } from "@/components/search-bar";
import { api } from "@/lib/api";
import Dashboard from "./dashboard";

export default function HODPage() {
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [approvals, setApprovals] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [allocations, setAllocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { user: currentUser, logout, requireAuth } = useAuth();

  // Enhanced search for approvals
  const approvalSearch = useSearch({
    data: approvals,
    searchFields: ["type", "requester", "department"],
  });
  const approvalFilters = [
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
    { label: "Course Requests", value: "course" },
    { label: "Faculty Requests", value: "faculty" },
  ];
  const [selectedApprovalFilters, setSelectedApprovalFilters] = useState<
    string[]
  >([]);

  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );

  useEffect(() => {
    // Check authentication with new hook
    if (!requireAuth(["hod"])) {
      return;
    }

    let mounted = true;
    (async () => {
      try {
        const [approvalsData, reportsData, allocationsData] = await Promise.all(
          [api.listApprovals(), api.listReports(), api.listCourseAllocations()]
        );
        if (!mounted) return;
        setApprovals(approvalsData);
        setReports(reportsData);
        setAllocations(allocationsData);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [requireAuth]);

  // Filter approvals based on search and filters
  const filteredApprovals = approvalSearch.filteredData.filter((approval) => {
    if (selectedApprovalFilters.length === 0) return true;
    return (
      selectedApprovalFilters.includes(approval.status) ||
      selectedApprovalFilters.includes(approval.type)
    );
  });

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

  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      await api.generateReport();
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

  const handleApproveRequest = async (id: number) => {
    try {
      await api.approveRequest(id);
      setApprovals((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "approved" } : a))
      );
      addNotification({
        title: "Request Approved",
        message: `Approval request #${id} has been approved`,
        type: "success",
      });
    } catch (err: any) {
      addNotification({
        title: "Approval Failed",
        message: `Error approving request: ${err?.message || "Unknown error"}`,
        type: "error",
      });
    }
  };

  const handleRejectRequest = async (id: number) => {
    try {
      await api.rejectRequest(id);
      setApprovals((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "rejected" } : a))
      );
      addNotification({
        title: "Request Rejected",
        message: `Approval request #${id} has been rejected`,
        type: "warning",
      });
    } catch (err: any) {
      addNotification({
        title: "Rejection Failed",
        message: `Error rejecting request: ${err?.message || "Unknown error"}`,
        type: "error",
      });
    }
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

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-medium">Loading HOD Dashboard...</div>
          <div className="text-sm text-muted-foreground">
            Fetching data from backend
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard />;
}
