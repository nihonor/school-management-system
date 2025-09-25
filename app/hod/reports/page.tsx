"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import { api } from "@/lib/api";
import { useNotificationStore } from "@/lib/store";

export default function HODReportsPage() {
  const [reports, setReports] = useState<
    { id: number; status: string; created_at: string }[]
  >([]);
  const addNotification = useNotificationStore((s) => s.addNotification);

  const handleGenerate = async () => {
    try {
      const r = await api.generateReport();
      setReports((prev) => [r as any, ...prev]);
      addNotification({
        title: "Report Generated",
        message: "New report created",
        type: "success",
      });
    } catch (err: any) {
      addNotification({
        title: "Backend Unavailable",
        message: err?.message ?? "",
        type: "warning",
      });
    }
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
          <div className="ml-auto">
            <Button onClick={handleGenerate}>Generate Report</Button>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Reports</CardTitle>
            <CardDescription>Generated reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {reports.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between p-3 border rounded"
                >
                  <span>Report #{r.id}</span>
                  <Badge
                    variant={r.status === "generated" ? "default" : "secondary"}
                  >
                    {r.status}
                  </Badge>
                </div>
              ))}
              {reports.length === 0 && (
                <div className="text-sm text-muted-foreground">
                  No reports yet.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

