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
import { Progress } from "@/components/ui/progress";
import {
  GraduationCap,
  Search,
  Bell,
  Settings,
  LogOut,
  DollarSign,
  CreditCard,
  TrendingUp,
  Users,
  FileText,
  Download,
  Plus,
  MoreHorizontal,
  AlertCircle,
  Receipt,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useTransactionSearch } from "@/hooks/use-search";
import { SearchBar } from "@/components/search-bar";
import { NotificationDropdown } from "@/components/notification-dropdown";
import { api } from "@/lib/api";

export default function FinanceDashboard() {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>({
    total_revenue: "$0",
    outstanding_fees: "$0",
    monthly_collection: "$0",
    active_students: 0,
    recent_transactions: [],
    outstanding_fees_list: [],
    monthly_revenue: [],
  });
  const [allTransactions, setAllTransactions] = useState<any[]>([]);

  const router = useRouter();
  const { toast } = useToast();
  const { user: currentUser, logout, requireAuth } = useAuth();

  // Enhanced search for transactions
  const transactionSearch = useTransactionSearch(allTransactions);
  const transactionFilters = [
    { label: "Tuition", value: "tuition" },
    { label: "Fees", value: "fees" },
    { label: "Books", value: "books" },
    { label: "Paid", value: "completed" },
    { label: "Pending", value: "pending" },
    { label: "Overdue", value: "overdue" },
  ];
  const [selectedTransactionFilters, setSelectedTransactionFilters] = useState<
    string[]
  >([]);

  useEffect(() => {
    // Check authentication with new hook
    if (!requireAuth(["finance", "admin"])) {
      return;
    }

    loadDashboardData();
  }, [requireAuth]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Load finance dashboard data in parallel
      const [dashboardResponse, transactionsResponse, invoicesResponse] =
        await Promise.all([
          api.getFinanceDashboard().catch(() => dashboardData),
          api.listTransactions().catch(() => []),
          api.listInvoices().catch(() => []),
        ]);

      setDashboardData(dashboardResponse);
      setAllTransactions([...transactionsResponse, ...invoicesResponse]);

      toast({
        title: "Dashboard loaded",
        description: "Finance dashboard has been updated.",
      });
    } catch (error: any) {
      console.error("Error loading dashboard data:", error);
      toast({
        title: "Error loading dashboard",
        description: "Failed to load dashboard data. Using demo data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter transactions based on search and filters
  const filteredTransactions = transactionSearch.filteredData.filter(
    (transaction) => {
      if (selectedTransactionFilters.length === 0) return true;
      return (
        selectedTransactionFilters.includes(transaction.type) ||
        selectedTransactionFilters.includes(transaction.status)
      );
    }
  );

  const financeStats = [
    {
      title: "Total Revenue",
      value: dashboardData.total_revenue || "$2,847,500",
      change: "+12.5%",
      description: "This academic year",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Outstanding Fees",
      value: dashboardData.outstanding_fees || "$156,750",
      change: "-8.2%",
      description: "Pending collection",
      icon: AlertCircle,
      color: "text-orange-600",
    },
    {
      title: "Monthly Collection",
      value: dashboardData.monthly_collection || "$324,200",
      change: "+15.3%",
      description: "December 2024",
      icon: TrendingUp,
      color: "text-blue-600",
    },
    {
      title: "Active Students",
      value: dashboardData.active_students?.toString() || "2,847",
      change: "+3.1%",
      description: "Fee-paying students",
      icon: Users,
      color: "text-purple-600",
    },
  ];

  const fallbackRecentTransactions = [
    {
      id: 1,
      studentId: "STU2024001",
      studentName: "Alice Johnson",
      amount: 2500,
      type: "Tuition Fee",
      status: "Completed",
      date: "Dec 16, 2024",
      method: "Credit Card",
      reference: "TXN001234",
    },
    {
      id: 2,
      studentId: "STU2024002",
      studentName: "Bob Smith",
      amount: 1200,
      type: "Lab Fee",
      status: "Completed",
      date: "Dec 15, 2024",
      method: "Bank Transfer",
      reference: "TXN001235",
    },
    {
      id: 3,
      studentId: "STU2024003",
      studentName: "Carol Davis",
      amount: 3000,
      type: "Semester Fee",
      status: "Pending",
      date: "Dec 14, 2024",
      method: "Check",
      reference: "TXN001236",
    },
    {
      id: 4,
      studentId: "STU2024004",
      studentName: "David Wilson",
      amount: 800,
      type: "Library Fee",
      status: "Failed",
      date: "Dec 13, 2024",
      method: "Credit Card",
      reference: "TXN001237",
    },
  ];

  const fallbackOutstandingFees = [
    {
      id: 1,
      studentId: "STU2024005",
      studentName: "Emma Brown",
      totalDue: 4500,
      overdueDays: 15,
      lastPayment: "Nov 30, 2024",
      feeType: "Tuition + Lab",
      semester: "Fall 2024",
    },
    {
      id: 2,
      studentId: "STU2024006",
      studentName: "Frank Miller",
      totalDue: 2800,
      overdueDays: 8,
      lastPayment: "Dec 8, 2024",
      feeType: "Tuition",
      semester: "Fall 2024",
    },
    {
      id: 3,
      studentId: "STU2024007",
      studentName: "Grace Lee",
      totalDue: 1500,
      overdueDays: 22,
      lastPayment: "Nov 24, 2024",
      feeType: "Hostel Fee",
      semester: "Fall 2024",
    },
    {
      id: 4,
      studentId: "STU2024008",
      studentName: "Henry Taylor",
      totalDue: 3200,
      overdueDays: 5,
      lastPayment: "Dec 11, 2024",
      feeType: "Semester Fee",
      semester: "Fall 2024",
    },
  ];

  const fallbackFeeStructure = [
    {
      id: 1,
      category: "Tuition Fee",
      amount: 2500,
      frequency: "Per Semester",
      description: "Core academic instruction",
      applicableTo: "All Students",
    },
    {
      id: 2,
      category: "Lab Fee",
      amount: 800,
      frequency: "Per Semester",
      description: "Laboratory usage and materials",
      applicableTo: "Science Students",
    },
    {
      id: 3,
      category: "Library Fee",
      amount: 200,
      frequency: "Per Semester",
      description: "Library access and resources",
      applicableTo: "All Students",
    },
    {
      id: 4,
      category: "Sports Fee",
      amount: 300,
      frequency: "Per Year",
      description: "Sports facilities and equipment",
      applicableTo: "All Students",
    },
    {
      id: 5,
      category: "Hostel Fee",
      amount: 1500,
      frequency: "Per Semester",
      description: "Accommodation and meals",
      applicableTo: "Hostel Students",
    },
  ];

  const fallbackMonthlyRevenue = [
    { month: "Jan", revenue: 285000 },
    { month: "Feb", revenue: 298000 },
    { month: "Mar", revenue: 312000 },
    { month: "Apr", revenue: 295000 },
    { month: "May", revenue: 318000 },
    { month: "Jun", revenue: 305000 },
    { month: "Jul", revenue: 289000 },
    { month: "Aug", revenue: 334000 },
    { month: "Sep", revenue: 342000 },
    { month: "Oct", revenue: 328000 },
    { month: "Nov", revenue: 315000 },
    { month: "Dec", revenue: 324000 },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading finance dashboard...</span>
        </div>
      </div>
    );
  }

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
            <Badge variant="secondary">Finance Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <SearchBar
              placeholder="Search transactions, students..."
              value={transactionSearch.query}
              onChange={transactionSearch.setQuery}
              filters={transactionFilters}
              selectedFilters={selectedTransactionFilters}
              onFilterChange={setSelectedTransactionFilters}
              resultsCount={filteredTransactions.length}
              className="w-80"
            />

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
                      alt="Finance"
                    />
                    <AvatarFallback>FN</AvatarFallback>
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
                        : "Finance User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser?.department || "Finance Officer"}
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
            <Link href="/finance/transactions">
              <Button variant="ghost" className="w-full justify-start">
                <CreditCard className="mr-2 h-4 w-4" />
                Transactions
              </Button>
            </Link>
            <Link href="/finance/outstanding">
              <Button variant="ghost" className="w-full justify-start">
                <AlertCircle className="mr-2 h-4 w-4" />
                Outstanding Fees
              </Button>
            </Link>
            <Link href="/finance/fee-structure">
              <Button variant="ghost" className="w-full justify-start">
                <DollarSign className="mr-2 h-4 w-4" />
                Fee Structure
              </Button>
            </Link>
            <Link href="/finance/invoices">
              <Button variant="ghost" className="w-full justify-start">
                <Receipt className="mr-2 h-4 w-4" />
                Invoices
              </Button>
            </Link>
            <Link href="/finance/reports">
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Reports
              </Button>
            </Link>
            <Link href="/finance/settings">
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Finance Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, Maria! Here's your financial overview.
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Record Payment
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {financeStats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                      <span
                        className={
                          stat.change.startsWith("+")
                            ? "text-green-600"
                            : "text-red-600"
                        }
                      >
                        {stat.change}
                      </span>{" "}
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="outstanding">Outstanding</TabsTrigger>
                <TabsTrigger value="structure">Fee Structure</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Revenue Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Monthly Revenue Trend</CardTitle>
                      <CardDescription>
                        Revenue collection over the past 12 months
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {(dashboardData.monthly_revenue?.length
                          ? dashboardData.monthly_revenue
                          : fallbackMonthlyRevenue
                        )
                          .slice(-6)
                          .map((data, index) => (
                            <div
                              key={data.month}
                              className="flex items-center justify-between"
                            >
                              <span className="text-sm font-medium">
                                {data.month} 2024
                              </span>
                              <div className="flex items-center space-x-2">
                                <div className="w-32 bg-secondary rounded-full h-2">
                                  <div
                                    className="bg-primary h-2 rounded-full"
                                    style={{
                                      width: `${
                                        (data.revenue / 350000) * 100
                                      }%`,
                                    }}
                                  ></div>
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  ${(data.revenue / 1000).toFixed(0)}k
                                </span>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Collection Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Collection Summary</CardTitle>
                      <CardDescription>
                        Payment status breakdown
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Collected</span>
                            <span>85%</span>
                          </div>
                          <Progress value={85} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            $2,420,250 collected
                          </p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Pending</span>
                            <span>12%</span>
                          </div>
                          <Progress value={12} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            $341,700 pending
                          </p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Overdue</span>
                            <span>3%</span>
                          </div>
                          <Progress value={3} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            $85,550 overdue
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Transactions */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Recent Transactions</CardTitle>
                      <CardDescription>
                        Latest payment activities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {(allTransactions.length
                            ? allTransactions
                            : fallbackRecentTransactions
                          )
                            .slice(0, 5)
                            .map((transaction: any) => (
                              <TableRow key={transaction.id}>
                                <TableCell>
                                  <div>
                                    <p className="font-medium">
                                      {transaction.studentName}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {transaction.studentId}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell className="font-medium">
                                  $
                                  {Number(
                                    transaction.amount ?? 0
                                  ).toLocaleString()}
                                </TableCell>
                                <TableCell>
                                  {transaction.type ||
                                    transaction.category ||
                                    ""}
                                </TableCell>
                                <TableCell>
                                  {transaction.method ||
                                    transaction.payment_method ||
                                    ""}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    variant={
                                      transaction.status === "Completed"
                                        ? "default"
                                        : transaction.status === "Pending"
                                        ? "secondary"
                                        : "destructive"
                                    }
                                  >
                                    {transaction.status}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  {transaction.date ||
                                    transaction.created_at ||
                                    transaction.issued_at ||
                                    ""}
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
                                        View Details
                                      </DropdownMenuItem>
                                      <DropdownMenuItem>
                                        Generate Receipt
                                      </DropdownMenuItem>
                                      <DropdownMenuSeparator />
                                      <DropdownMenuItem>
                                        Refund
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="transactions" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>All Transactions</CardTitle>
                        <CardDescription>
                          Complete transaction history
                        </CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline">Filter</Button>
                        <Button variant="outline">
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Reference</TableHead>
                          <TableHead>Student</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {(allTransactions.length
                          ? allTransactions
                          : fallbackRecentTransactions
                        ).map((transaction: any) => (
                          <TableRow key={transaction.id}>
                            <TableCell className="font-mono text-xs">
                              {transaction.reference}
                            </TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium">
                                  {transaction.studentName}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {transaction.studentId}
                                </p>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">
                              $
                              {Number(transaction.amount ?? 0).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              {transaction.type || transaction.category || ""}
                            </TableCell>
                            <TableCell>
                              {transaction.method ||
                                transaction.payment_method ||
                                ""}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  transaction.status === "Completed"
                                    ? "default"
                                    : transaction.status === "Pending"
                                    ? "secondary"
                                    : "destructive"
                                }
                              >
                                {transaction.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {transaction.date ||
                                transaction.created_at ||
                                transaction.issued_at ||
                                ""}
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
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Generate Receipt
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Send Reminder
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>Refund</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="outstanding" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Outstanding Fees</CardTitle>
                        <CardDescription>
                          Students with pending payments
                        </CardDescription>
                      </div>
                      <Button>Send Reminders</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student</TableHead>
                          <TableHead>Amount Due</TableHead>
                          <TableHead>Fee Type</TableHead>
                          <TableHead>Overdue Days</TableHead>
                          <TableHead>Last Payment</TableHead>
                          <TableHead>Semester</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {(dashboardData.outstanding_fees_list?.length
                          ? dashboardData.outstanding_fees_list
                          : fallbackOutstandingFees
                        ).map((fee: any) => (
                          <TableRow key={fee.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{fee.studentName}</p>
                                <p className="text-xs text-muted-foreground">
                                  {fee.studentId}
                                </p>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium text-red-600">
                              $
                              {Number(
                                (fee.totalDue ?? fee.amount_due) || 0
                              ).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              {fee.feeType || fee.type || ""}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  fee.overdueDays > 15
                                    ? "destructive"
                                    : fee.overdueDays > 7
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {fee.overdueDays} days
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {fee.lastPayment || fee.last_payment || ""}
                            </TableCell>
                            <TableCell>
                              {fee.semester || fee.term || ""}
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
                                    Send Reminder
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Payment Plan
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    View History
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    Contact Student
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="structure" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Fee Structure</CardTitle>
                        <CardDescription>
                          Current fee categories and amounts
                        </CardDescription>
                      </div>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Fee Category
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {feeStructure.map((fee) => (
                        <Card
                          key={fee.id}
                          className="hover:shadow-md transition-shadow"
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg">
                                {fee.category}
                              </CardTitle>
                              <Badge variant="outline">${fee.amount}</Badge>
                            </div>
                            <CardDescription>{fee.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Frequency:
                                </span>
                                <span>{fee.frequency}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Applicable to:
                                </span>
                                <span>{fee.applicableTo}</span>
                              </div>
                            </div>
                            <div className="mt-4 flex space-x-2">
                              <Button size="sm" variant="outline">
                                Edit
                              </Button>
                              <Button size="sm" variant="outline">
                                View Details
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
