"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import { useNotificationStore } from "@/lib/store";

type Item = { id: number; title: string; time: string };

export default function HODSchedulePage() {
  const [events, setEvents] = useState<Item[]>([]);
  const [form, setForm] = useState({ title: "", time: "" });
  const addNotification = useNotificationStore((s) => s.addNotification);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.time) return;
    setEvents((prev) => [
      { id: Date.now(), title: form.title, time: form.time },
      ...prev,
    ]);
    addNotification({
      title: "Schedule Updated",
      message: `${form.title} added`,
      type: "success",
    });
    setForm({ title: "", time: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">EduManage</span>
            </Link>
            <Badge variant="secondary">HOD Portal</Badge>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Schedule Management</CardTitle>
            <CardDescription>Create department events</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleAdd}
              className="grid grid-cols-1 md:grid-cols-3 gap-3"
            >
              <Input
                placeholder="Event title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <Input
                placeholder="Time (e.g., Fri 10:00)"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
              <Button type="submit">Add</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming</CardTitle>
            <CardDescription>Department events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {events.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between p-3 border rounded"
                >
                  <span>{e.title}</span>
                  <Badge variant="secondary">{e.time}</Badge>
                </div>
              ))}
              {events.length === 0 && (
                <div className="text-sm text-muted-foreground">
                  No events yet.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}


