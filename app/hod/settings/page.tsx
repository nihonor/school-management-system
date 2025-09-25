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
import { Label } from "@/components/ui/label";
import { GraduationCap } from "lucide-react";
import { useNotificationStore } from "@/lib/store";

export default function HODSettingsPage() {
  const [deptName, setDeptName] = useState("Mathematics");
  const addNotification = useNotificationStore((s) => s.addNotification);

  const handleSave = () => {
    addNotification({
      title: "Settings Saved",
      message: `Department set to ${deptName}`,
      type: "success",
    });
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
            <CardTitle>Settings</CardTitle>
            <CardDescription>Configure department settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dept">Department name</Label>
              <Input
                id="dept"
                value={deptName}
                onChange={(e) => setDeptName(e.target.value)}
              />
            </div>
            <Button onClick={handleSave}>Save</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}


