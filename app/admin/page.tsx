"use client";

import { useState, useEffect, useRef } from "react";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  Search,
  Plus,
  MoreHorizontal,
  Bell,
  Settings,
  LogOut,
  School,
  Calendar,
  BarChart3,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, setAuthToken } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useUserSearch } from "@/hooks/use-search";
import { SearchBar } from "@/components/search-bar";
import { AddUserDialog } from "@/components/add-user-dialog";
import { AddCourseDialog } from "@/components/add-course-dialog";
import {
  AddEventDialog,
  ViewEditEventDialogs,
} from "@/components/add-event-dialog";
import { NotificationDropdown } from "@/components/notification-dropdown";
import { formatDistanceToNow } from "date-fns";

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>({});
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [systemAlerts, setSystemAlerts] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const { toast } = useToast();
  const { user: currentUser, logout, requireAuth } = useAuth();

  // Enhanced search for users
  const userSearch = useUserSearch(allUsers);
  const userFilters = [
    {
      label: "Students",
      value: "student",
      count: allUsers.filter((u) => u.role === "student").length,
    },
    {
      label: "Teachers",
      value: "teacher",
      count: allUsers.filter((u) => u.role === "teacher").length,
    },
    {
      label: "Admin",
      value: "admin",
      count: allUsers.filter((u) => u.role === "admin").length,
    },
    {
      label: "HOD",
      value: "hod",
      count: allUsers.filter((u) => u.role === "hod").length,
    },
    {
      label: "Finance",
      value: "finance",
      count: allUsers.filter((u) => u.role === "finance").length,
    },
  ];
  const [selectedUserFilters, setSelectedUserFilters] = useState<string[]>([]);

  const hasLoadedRef = useRef(false);
  useEffect(() => {
    if (hasLoadedRef.current) return;
    hasLoadedRef.current = true;
    // Check authentication with new hook
    if (!requireAuth(["admin"])) {
      setLoading(false);
      return;
    }
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Load all dashboard data in parallel
      const [statsData, usersData, alertsData, eventsData, allUsersData] =
        await Promise.all([
          api.getAdminStats(),
          api.getRecentUsers(),
          api.getSystemAlerts(),
          api.getUpcomingEvents(),
          api.listUsers(), // Fetch all users for search
        ]);

      setStats(statsData);
      setRecentUsers(usersData);
      setAllUsers(allUsersData);
      setSystemAlerts(
        alertsData.map((alert) => ({
          ...alert,
          time: formatDistanceToNow(new Date(alert.timestamp), {
            addSuffix: true,
          }),
        }))
      );
      setUpcomingEvents(eventsData);
    } catch (error: any) {
      console.error("Error loading dashboard data:", error);
      toast({
        title: "Error loading dashboard",
        description: "Failed to load dashboard data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter users based on selected filters and search
  const filteredUsers = userSearch.filteredData.filter((user) => {
    if (selectedUserFilters.length === 0) return true;
    return selectedUserFilters.includes(user.role);
  });

  const dashboardStats = [
    {
      title: "Total Students",
      value: stats?.total_students?.toString() || "0",
      change: "",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Total Teachers",
      value: stats?.total_teachers?.toString() || "0",
      change: "",
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "Total Courses",
      value: stats?.total_courses?.toString() || "0",
      change: "",
      icon: BookOpen,
      color: "text-purple-600",
    },
    {
      title: "Monthly Revenue",
      value: `$${stats?.monthly_revenue || "0"}`,
      change: stats?.revenue_change || "",
      icon: DollarSign,
      color: "text-yellow-600",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="flex h-16 items-center px-6 relative">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">EduManage</span>
            </Link>
            <Badge variant="secondary">Admin Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <SearchBar
              placeholder="Search users, courses..."
              value={userSearch.query}
              onChange={userSearch.setQuery}
              filters={userFilters}
              selectedFilters={selectedUserFilters}
              onFilterChange={setSelectedUserFilters}
              resultsCount={filteredUsers.length}
              className="w-80"
            />

            <NotificationDropdown />

            {/* Temporary visible logout button for testing */}
            <Button 
              variant="ghost" 
              size="sm"
              onClick={logout}
              className="text-sm"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src="/placeholder.svg?height=32&width=32"
                      alt="Admin"
                    />
                    <AvatarFallback>
                      {currentUser
                        ? `${currentUser.first_name?.[0] || ""}${currentUser.last_name?.[0] || ""}`.toUpperCase() || "AD"
                        : "AD"}
                    </AvatarFallback>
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
                        : "Admin User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser?.email || "admin@school.edu"}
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
              <BarChart3 className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Link href="/admin/user-management">
              <Button variant="ghost" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                User Management
              </Button>
            </Link>
            <Link href="/admin/academic-management">
              <Button variant="ghost" className="w-full justify-start">
                <School className="mr-2 h-4 w-4" />
                Academic Management
              </Button>
            </Link>
            <Button variant="ghost" className="w-full justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Academic Calendar
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <DollarSign className="mr-2 h-4 w-4" />
              Financial Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              System Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back! Here's what's happening at your school.
                </p>
              </div>
              <div className="flex gap-2">
                <AddUserDialog />
                <AddCourseDialog />
                <AddEventDialog />
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardStats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    {stat.change && (
                      <p className="text-xs text-muted-foreground">
                        <span className="text-green-600">{stat.change}</span>{" "}
                        from last month
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="users">User Management</TabsTrigger>
                <TabsTrigger value="system">System Health</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Users */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent User Activity</CardTitle>
                      <CardDescription>
                        Latest user registrations and updates
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentUsers.map(
                          (user: {
                            id: number;
                            name: string;
                            role: string;
                            department: string;
                            status: string;
                          }) => (
                            <div
                              key={user.id}
                              className="flex items-center space-x-4"
                            >
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  {user.name
                                    .split(" ")
                                    .map((n: string) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">
                                  {user.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {user.role} - {user.department}
                                </p>
                              </div>
                              <Badge
                                variant={
                                  user.status === "Active"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {user.status}
                              </Badge>
                            </div>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* System Alerts */}
                  <Card>
                    <CardHeader>
                      <CardTitle>System Alerts</CardTitle>
                      <CardDescription>
                        Important notifications and updates
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {systemAlerts.map((alert) => (
                          <div
                            key={alert.id}
                            className="flex items-start space-x-4"
                          >
                            <div
                              className={`w-2 h-2 rounded-full mt-2 ${
                                alert.type === "warning"
                                  ? "bg-yellow-500"
                                  : alert.type === "info"
                                  ? "bg-blue-500"
                                  : "bg-green-500"
                              }`}
                            />
                            <div className="flex-1 space-y-1">
                              <p className="text-sm">{alert.message}</p>
                              <p className="text-xs text-muted-foreground">
                                {alert.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="users" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>User Management</CardTitle>
                        <CardDescription>
                          Manage all users in the system
                        </CardDescription>
                      </div>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add User
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Join Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={7}
                              className="text-center py-8 text-muted-foreground"
                            >
                              No users found matching your search criteria.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredUsers.map((user) => (
                            <TableRow key={user.id}>
                              <TableCell className="font-medium">
                                {user.name ||
                                  `${user.first_name} ${user.last_name}`.trim() ||
                                  user.username}
                              </TableCell>
                              <TableCell>{user.email}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="capitalize">
                                  {user.role}
                                </Badge>
                              </TableCell>
                              <TableCell>{user.department || "N/A"}</TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    user.status === "Active"
                                      ? "default"
                                      : user.status === "Pending"
                                      ? "secondary"
                                      : "outline"
                                  }
                                >
                                  {user.status || "Active"}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                {user.joinDate || user.date_joined || "N/A"}
                              </TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      className="h-8 w-8 p-0"
                                    >
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                      Edit User
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      View Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-destructive">
                                      Delete User
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="system" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Server Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">All systems operational</span>
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>CPU Usage</span>
                          <span>45%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: "45%" }}
                          ></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Database</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Connected</span>
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Storage Used</span>
                          <span>2.4 GB</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: "60%" }}
                          ></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Events</CardTitle>
                      <CardDescription>
                        Academic calendar highlights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {upcomingEvents.map((event) => (
                          <div
                            key={event.id}
                            className="flex items-center justify-between p-2 rounded border"
                          >
                            <div>
                              <p className="text-sm font-medium">
                                {event.title}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(
                                  event.start_date
                                ).toLocaleDateString()}{" "}
                                -{" "}
                                {new Date(event.end_date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                        {upcomingEvents.length === 0 && (
                          <p className="text-sm text-muted-foreground">
                            No upcoming events.
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Active Sessions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">1,247</div>
                      <p className="text-xs text-muted-foreground">
                        <span className="text-green-600">+5%</span> from
                        yesterday
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
