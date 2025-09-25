"use client";

import { useState } from "react";
import Link from "next/link";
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
import { GraduationCap, Search, CheckCircle } from "lucide-react";
import { api } from "@/lib/api";
import { useNotificationStore } from "@/lib/store";

type Approval = {
  id: number;
  title: string;
  teacher: string;
  type: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "approved" | "rejected";
};

export default function HODApprovalsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [approvals, setApprovals] = useState<Approval[]>([
    {
      id: 1,
      title: "Grade Change - CS101",
      teacher: "Prof. Smith",
      type: "Grade",
      priority: "high",
      status: "pending",
    },
    {
      id: 2,
      title: "Leave Request",
      teacher: "Prof. Lee",
      type: "Leave",
      priority: "medium",
      status: "pending",
    },
  ]);
  const addNotification = useNotificationStore((s) => s.addNotification);

  const handle = async (id: number, action: "approve" | "reject") => {
    setApprovals((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: action === "approve" ? "approved" : "rejected" }
          : a
      )
    );
    try {
      if (action === "approve") await api.approve(id);
      else await api.reject(id);
      addNotification({
        title: `Request ${action === "approve" ? "Approved" : "Rejected"}`,
        message: `Request ${id} ${action}d`,
        type: action === "approve" ? "success" : "info",
      });
    } catch {
      setApprovals((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "pending" } : a))
      );
      addNotification({
        title: "Backend Unavailable",
        message: `Change saved locally`,
        type: "warning",
      });
    }
  };

  const filtered = approvals.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search approvals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Approvals</CardTitle>
            <CardDescription>Review and take action</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filtered.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        a.priority === "high"
                          ? "bg-red-500"
                          : a.priority === "medium"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium">{a.title}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{a.type}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {a.teacher}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        a.status === "pending"
                          ? "secondary"
                          : a.status === "approved"
                          ? "default"
                          : "destructive"
                      }
                    >
                      {a.status}
                    </Badge>
                    {a.status === "pending" ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handle(a.id, "reject")}
                        >
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handle(a.id, "approve")}
                        >
                          Approve
                        </Button>
                      </>
                    ) : (
                      <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}


