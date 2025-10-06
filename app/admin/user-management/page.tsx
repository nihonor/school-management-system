"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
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
  Search,
  MoreHorizontal,
  Bell,
  Settings,
  LogOut,
  School,
  Calendar,
  BarChart3,
  DollarSign,
  Filter,
  Download,
  Edit,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/lib/store";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { AddUserDialog } from "@/components/add-user-dialog";
import { NotificationDropdown } from "@/components/notification-dropdown";
import { useAuth } from "@/hooks/use-auth";

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [editRole, setEditRole] = useState<string>("");
  const [editDept, setEditDept] = useState<string>("");
  const [resetPwd, setResetPwd] = useState<string | null>(null);
  const [resetLoading, setResetLoading] = useState(false);

  const { users, updateUser, deleteUser, setUsers } = useUserStore();
  // Load users from backend on mount to ensure real user IDs
  useEffect(() => {
    let cancelled = false;
    api
      .listUsers()
      .then((remote) => {
        if (cancelled) return;
        setUsers(
          remote.map((u) => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role as any,
            department: u.department || "",
            status: (u.status as any) || "Active",
            joinDate: u.join_date || "",
            lastLogin: "",
          }))
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  const { toast } = useToast();
  const { logout } = useAuth();

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.department.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      const matchesStatus =
        statusFilter === "all" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const handleStatusToggle = (userId: number, currentStatus: string) => {
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";
    updateUser(userId, { status: newStatus as any });
  };

  const handleDeleteUser = (userId: number) => {
    setSelectedUser(users.find((u) => u.id === userId) || null);
    setDeleteOpen(true);
  };

  const handleResetPassword = async (userId: number) => {
    setSelectedUser(users.find((u) => u.id === userId) || null);
    setResetPwd(null);
    setResetOpen(true);
  };

  const performResetPassword = async () => {
    if (!selectedUser) return;
    if (resetPwd) return; // prevent generating multiple times per dialog open
    try {
      setResetLoading(true);
      const res = await api.resetUserPassword(selectedUser.id);
      const pwd = res?.temp_password || null;
      setResetPwd(pwd);
      if (pwd) {
        try {
          await navigator.clipboard.writeText(pwd);
          toast({
            title: "Password Reset",
            description: "Temp password copied to clipboard.",
          });
        } catch {
          toast({
            title: "Password Reset",
            description: `Temp password: ${pwd}`,
          });
        }
      } else {
        toast({
          title: "Password Reset",
          description: "Temporary password generated.",
        });
      }
    } catch (e: any) {
      toast({
        title: "Reset failed",
        description: e?.message || "Unable to reset password",
        variant: "destructive",
      });
    } finally {
      setResetLoading(false);
    }
  };

  const openProfileView = (user: any) => {
    setSelectedUser(user);
    setProfileOpen(true);
  };

  const openEditUser = (user: any) => {
    setSelectedUser(user);
    setEditRole(user.role || "");
    setEditDept(user.department || "");
    setEditOpen(true);
  };

  const saveEditUser = async () => {
    if (!selectedUser) return;
    try {
      await api.updateUser(selectedUser.id, {
        role: editRole || selectedUser.role,
        department: editDept ?? selectedUser.department,
        is_active: selectedUser.status === "Active",
      });
      updateUser(selectedUser.id, {
        role: (editRole || selectedUser.role) as any,
        department: editDept ?? selectedUser.department,
      } as any);
      toast({
        title: "User updated",
        description: `${selectedUser.name} updated successfully`,
      });
      setEditOpen(false);
      setSelectedUser(null);
    } catch (e: any) {
      toast({
        title: "Update failed",
        description: e?.message || "Could not update user",
        variant: "destructive",
      });
    }
  };

  const confirmDeleteUser = () => {
    if (!selectedUser) return;
    deleteUser(selectedUser.id);
    setDeleteOpen(false);
    setSelectedUser(null);
    toast({ title: "User deleted", description: "The user was removed." });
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
            <Badge variant="secondary">Admin Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>

            <NotificationDropdown />

            <DropdownMenu
              onOpenChange={(open) => console.log("profile menu open:", open)}
            >
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full z-50 pointer-events-auto"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src="/placeholder.svg?height=32&width=32"
                      alt="Admin"
                    />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56"
                align="end"
                side="bottom"
                sideOffset={8}
                avoidCollisions={false}
                alignOffset={0}
                collisionPadding={0}
                forceMount
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Admin User
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      admin@school.edu
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={(e) => {
                    e.preventDefault();
                    logout();
                  }}
                >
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
            <Link href="/admin">
              <Button variant="ghost" className="w-full justify-start">
                <BarChart3 className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <Users className="mr-2 h-4 w-4" />
              User Management
            </Button>
            <Link href="/admin/academic-management">
              <Button variant="ghost" className="w-full justify-start">
                <School className="mr-2 h-4 w-4" />
                Academic Management
              </Button>
            </Link>
            <Link href="/admin/academic-calendar">
              <Button variant="ghost" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Academic Calendar
              </Button>
            </Link>
            <Link href="/admin/financial-reports">
              <Button variant="ghost" className="w-full justify-start">
                <DollarSign className="mr-2 h-4 w-4" />
                Financial Reports
              </Button>
            </Link>
            <Link href="/admin/system-settings">
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" />
                System Settings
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
                <h1 className="text-3xl font-bold">User Management</h1>
                <p className="text-muted-foreground">
                  Manage all users in the system
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Users
                </Button>
                <AddUserDialog />
              </div>
            </div>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  <Button
                    variant={roleFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("all")}
                  >
                    <Filter className="mr-2 h-4 w-4" />
                    All Users ({users.length})
                  </Button>
                  <Button
                    variant={roleFilter === "teacher" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("teacher")}
                  >
                    Teachers ({users.filter((u) => u.role === "teacher").length}
                    )
                  </Button>
                  <Button
                    variant={roleFilter === "student" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("student")}
                  >
                    Students ({users.filter((u) => u.role === "student").length}
                    )
                  </Button>
                  <Button
                    variant={roleFilter === "hod" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("hod")}
                  >
                    HODs ({users.filter((u) => u.role === "hod").length})
                  </Button>
                  <Button
                    variant={roleFilter === "finance" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("finance")}
                  >
                    Finance ({users.filter((u) => u.role === "finance").length})
                  </Button>
                  <Button
                    variant={statusFilter === "Active" ? "default" : "outline"}
                    size="sm"
                    onClick={() =>
                      setStatusFilter(
                        statusFilter === "Active" ? "all" : "Active"
                      )
                    }
                  >
                    Active ({users.filter((u) => u.status === "Active").length})
                  </Button>
                  <Button
                    variant={statusFilter === "Pending" ? "default" : "outline"}
                    size="sm"
                    onClick={() =>
                      setStatusFilter(
                        statusFilter === "Pending" ? "all" : "Pending"
                      )
                    }
                  >
                    Pending (
                    {users.filter((u) => u.status === "Pending").length})
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>
                  Showing {filteredUsers.length} of {users.length} users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Join Date</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{user.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{user.role}</Badge>
                        </TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              user.status === "Active" ? "default" : "secondary"
                            }
                            className="cursor-pointer"
                            onClick={() =>
                              handleStatusToggle(user.id, user.status)
                            }
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.joinDate}</TableCell>
                        <TableCell>{user.lastLogin}</TableCell>
                        <TableCell className="text-right relative">
                          <DropdownMenu
                            onOpenChange={(open) =>
                              console.log(
                                "row menu open:",
                                open,
                                "user:",
                                user.name
                              )
                            }
                          >
                            <DropdownMenuTrigger asChild>
                              <div className="relative inline-flex z-50 pointer-events-auto">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 relative z-50 pointer-events-auto"
                                  onPointerDown={() => {
                                    console.log("More horizontal pointerdown");
                                  }}
                                  onMouseDown={() => {
                                    console.log("More horizontal mousedown");
                                  }}
                                  onClick={() => {
                                    console.log("More horizontal clicked");
                                  }}
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem
                                onSelect={(e) => {
                                  e.preventDefault();
                                  openEditUser(user);
                                }}
                              >
                                <Edit className="mr-2 h-4 w-4" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onSelect={(e) => {
                                  e.preventDefault();
                                  openProfileView(user);
                                }}
                              >
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onSelect={(e) => {
                                  e.preventDefault();
                                  handleResetPassword(user.id);
                                }}
                              >
                                Reset Password
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onSelect={(e) => {
                                  e.preventDefault();
                                  handleDeleteUser(user.id);
                                }}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete User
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
        </main>
      </div>
      {/* Edit User Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Role</label>
              <select
                className="h-9 rounded-md border bg-background px-3 text-sm"
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
              >
                <option value="admin">admin</option>
                <option value="teacher">teacher</option>
                <option value="student">student</option>
                <option value="hod">hod</option>
                <option value="finance">finance</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Department</label>
              <Input
                placeholder="Department"
                value={editDept}
                onChange={(e) => setEditDept(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveEditUser}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete user?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              user
              {selectedUser ? ` "${selectedUser.name}"` : ""}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteUser}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {/* Reset Password Dialog */}
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {selectedUser
                ? `Generate a temporary password for ${selectedUser.name}.`
                : "Generate a temporary password."}
            </p>
            {resetPwd && (
              <div className="grid gap-2">
                <label className="text-sm font-medium">
                  Temporary Password
                </label>
                <div className="flex items-center gap-2">
                  <Input readOnly value={resetPwd} />
                  <Button
                    variant="outline"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(resetPwd);
                        toast({
                          title: "Copied",
                          description: "Password copied to clipboard.",
                        });
                      } catch {}
                    }}
                  >
                    Copy
                  </Button>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResetOpen(false)}>
              Close
            </Button>
            <Button
              onClick={performResetPassword}
              disabled={resetLoading || !!resetPwd}
            >
              {resetLoading
                ? "Generating..."
                : resetPwd
                ? "Generated"
                : "Generate"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Profile Dialog */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>User Profile</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="grid gap-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{selectedUser.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Email</span>
                <span>{selectedUser.email}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Role</span>
                <span>
                  <Badge variant="outline">{selectedUser.role}</Badge>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Department</span>
                <span>{selectedUser.department}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Status</span>
                <span>{selectedUser.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Join Date</span>
                <span>{selectedUser.joinDate}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Last Login</span>
                <span>{selectedUser.lastLogin}</span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setProfileOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
