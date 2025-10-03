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
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNotificationStore } from "@/lib/store";
import { useAuth } from "@/hooks/use-auth";
import { useSearch } from "@/hooks/use-search";
import { SearchBar } from "@/components/search-bar";
import { NotificationDropdown } from "@/components/notification-dropdown";
import { api } from "@/lib/api";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  Search,
  FileText,
  CheckCircle,
  TrendingUp,
  Award,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";

const Dashboard = () => {
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );
  const { user: currentUser, logout } = useAuth();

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

  // Enhanced search for approvals
  const approvalSearch = useSearch({
    data: approvals,
    searchFields: ["type", "title", "teacher"],
  });
  const approvalFilters = [
    { label: "Pending", value: "pending" },
    { label: "High Priority", value: "high" },
    { label: "Medium Priority", value: "medium" },
    { label: "Course Material", value: "Course Material" },
    { label: "Grade Change", value: "Grade Change" },
    { label: "Leave Request", value: "Leave Request" },
  ];
  const [selectedApprovalFilters, setSelectedApprovalFilters] = useState<
    string[]
  >([]);

  // Filter approvals based on search and filters
  const filteredApprovals = approvalSearch.filteredData.filter((approval) => {
    if (selectedApprovalFilters.length === 0) return true;
    return (
      selectedApprovalFilters.includes(approval.status) ||
      selectedApprovalFilters.includes(approval.priority) ||
      selectedApprovalFilters.includes(approval.type)
    );
  });

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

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
            <Badge variant="secondary">HOD Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <NotificationDropdown />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src="/placeholder.svg?height=32&width=32"
                      alt="HOD"
                    />
                    <AvatarFallback>HD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {currentUser
                        ? `${currentUser.first_name} ${currentUser.last_name}`.trim() ||
                          currentUser.username
                        : "HOD User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser?.department || "Department Head"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout}>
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
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approvals
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Faculty Management
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <BookOpen className="mr-2 h-4 w-4" />
              Course Allocation
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Academic Calendar
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Department Overview
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, {currentUser?.first_name || "HOD"}! Here's
                  what's happening in your department.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <SearchBar
                  placeholder="Search approvals, reports..."
                  value={approvalSearch.query}
                  onChange={approvalSearch.setQuery}
                  filters={approvalFilters}
                  selectedFilters={selectedApprovalFilters}
                  onFilterChange={setSelectedApprovalFilters}
                  resultsCount={filteredApprovals.length}
                  className="w-full sm:w-80"
                />
                <Button
                  onClick={handleGenerateReport}
                  disabled={isGeneratingReport}
                >
                  {isGeneratingReport ? (
                    <>
                      <Clock className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Report
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {departmentStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        {stat.title}
                      </CardTitle>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              {/* Pending Approvals */}
              <Card className="lg:col-span-4">
                <CardHeader>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>
                    {approvals.length} requests awaiting your review
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {approvals.slice(0, 3).map((approval) => (
                      <div
                        key={approval.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">
                            {approval.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {approval.teacher} • {approval.date}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleApproveRequest(approval.id)}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1 text-green-500" />
                            Approve
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRejectRequest(approval.id)}
                          >
                            <XCircle className="h-4 w-4 mr-1 text-red-500" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                    {approvals.length > 3 && (
                      <Button variant="ghost" className="w-full">
                        View all {approvals.length} pending requests
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>
                    Latest updates in your department
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => {
                      const Icon = activity.icon;
                      return (
                        <div
                          key={activity.id}
                          className="flex items-center space-x-4"
                        >
                          <div className="flex-shrink-0">
                            <div className="p-2 bg-muted rounded-lg">
                              <Icon className="h-4 w-4" />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-medium leading-none">
                              {activity.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {activity.type} • {activity.date}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
