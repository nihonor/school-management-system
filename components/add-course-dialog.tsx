"use client";

import { useEffect, useState } from "react";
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
import { useCourseStore, useNotificationStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Plus } from "lucide-react";

export function AddCourseDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    code: "",
    department: "",
    instructor: "",
    students: 0,
    credits: 3,
    semester: "Fall 2024",
    status: "Active" as "Active" | "Inactive",
    schedule: "",
    room: "",
  });

  const addCourse = useCourseStore((s) => s.addCourse);
  const addNotification = useNotificationStore((s) => s.addNotification);

  const [saving, setSaving] = useState(false);
  const [teachers, setTeachers] = useState<Array<{ id: number; name: string }>>(
    []
  );
  const [loadingTeachers, setLoadingTeachers] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoadingTeachers(true);
    api
      .listTeachers()
      .then((ts) => {
        if (cancelled) return;
        setTeachers(ts.map((t) => ({ id: t.id, name: t.name })));
      })
      .catch(() => {
        if (cancelled) return;
        setTeachers([]);
      })
      .finally(() => {
        if (cancelled) return;
        setLoadingTeachers(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.code) return;
    try {
      setSaving(true);
      const res = await api.createCourse(form);
      addCourse({ ...form });
      addNotification({
        title: "Course Added",
        message: `${form.code} - ${form.name} created`,
        type: "success",
      });
      setOpen(false);
      setForm({
        ...form,
        name: "",
        code: "",
        department: "",
        instructor: "",
        students: 0,
        schedule: "",
        room: "",
      });
    } catch (err: any) {
      addNotification({
        title: "Failed to add course",
        message: err?.message || "",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Course
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Add New Course</DialogTitle>
          <DialogDescription>
            Define the course details and save.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Name</Label>
            <Input
              className="col-span-3"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Code</Label>
            <Input
              className="col-span-3"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Department</Label>
            <Input
              className="col-span-3"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Instructor</Label>
            <Select
              value={form.instructor}
              onValueChange={(v) => setForm({ ...form, instructor: v })}
              disabled={loadingTeachers}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue
                  placeholder={
                    loadingTeachers
                      ? "Loading teachers..."
                      : "Select instructor"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {teachers.length === 0 ? (
                  <SelectItem disabled value="none">
                    No users available
                  </SelectItem>
                ) : (
                  teachers.map((t) => (
                    <SelectItem key={t.id} value={String(t.id)}>
                      {t.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Credits</Label>
            <Input
              type="number"
              className="col-span-3"
              value={form.credits}
              onChange={(e) =>
                setForm({
                  ...form,
                  credits: parseInt(e.target.value || "0", 10),
                })
              }
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Semester</Label>
            <Input
              className="col-span-3"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Status</Label>
            <Select
              value={form.status}
              onValueChange={(v) => setForm({ ...form, status: v as any })}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Schedule</Label>
            <Input
              className="col-span-3"
              value={form.schedule}
              onChange={(e) => setForm({ ...form, schedule: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Room</Label>
            <Input
              className="col-span-3"
              value={form.room}
              onChange={(e) => setForm({ ...form, room: e.target.value })}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
