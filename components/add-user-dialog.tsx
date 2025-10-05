"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUserStore, useNotificationStore } from "@/lib/store";
import { api } from "@/lib/api";
import { UserPlus } from "lucide-react";

export function AddUserDialog() {
  const [open, setOpen] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    department: "",
  });

  const addUser = useUserStore((state) => state.addUser);
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.role ||
      !formData.department
    ) {
      return;
    }

    try {
      const created = await api.createUser({
        name: formData.name,
        email: formData.email,
        role: formData.role,
        department: formData.department,
      });

      addUser({
        ...formData,
        role: formData.role as any,
        status: "Pending",
        joinDate: new Date().toISOString().split("T")[0],
        lastLogin: "Never",
      });

      setCreatedPassword(created?.temp_password ?? null);
      // Keep the dialog open to show the temp password if returned
      setOpen(true);

      addNotification({
        title: "User Added",
        message: `${formData.name} has been added (ID: ${
          created?.id ?? "local"
        })`,
        type: "success",
      });
    } catch (err: any) {
      addNotification({
        title: "Backend Unavailable",
        message: `Saved locally. Error: ${err?.message ?? "unknown"}`,
        type: "warning",
      });
      // Fallback to local-only add
      addUser({
        ...formData,
        role: formData.role as any,
        status: "Pending",
        joinDate: new Date().toISOString().split("T")[0],
        lastLogin: "Never",
      });
    }

    setFormData({ name: "", email: "", role: "", department: "" });
    // Keep dialog open to show password if available
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add New User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Create a new user account for the school management system.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role" className="text-right">
                Role
              </Label>
              <Select
                value={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrator</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="hod">Head of Department</SelectItem>
                  <SelectItem value="finance">Finance Officer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department" className="text-right">
                Department
              </Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="col-span-3"
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add User</Button>
          </DialogFooter>
        </form>

        {createdPassword && (
          <div className="mt-4 rounded-md border p-3">
            <p className="mb-2 text-sm">Temporary password:</p>
            <div className="flex items-center gap-2">
              <Input readOnly value={createdPassword} />
              <Button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(createdPassword);
                    addNotification({
                      title: "Copied",
                      message: "Password copied to clipboard",
                      type: "success",
                    });
                  } catch {
                    addNotification({
                      title: "Copy failed",
                      message: "Could not copy password",
                      type: "warning",
                    });
                  }
                }}
              >
                Copy
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setCreatedPassword(null);
                  setOpen(false);
                }}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
