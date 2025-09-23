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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader as UIDialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  GraduationCap,
  Search,
  Bell,
  Settings as SettingsIcon,
  FileText,
  CheckCircle,
  Calendar,
  BookOpen,
} from "lucide-react";

export default function TeacherResourcesPage() {
  const [resources, setResources] = useState([
    { id: 1, title: "MATH301 - Lecture Slides Week 4", type: "Slides" },
    { id: 2, title: "CS101 - Lab Instructions", type: "Document" },
  ]);

  // Upload modal state
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadData, setUploadData] = useState({ title: "", type: "Document", file: null as File | null });

  // View modal state
  const [viewOpen, setViewOpen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);

  const handleUpload = () => {
    if (!uploadData.title) {
      alert("Please enter a title for the resource");
      return;
    }
    const toAdd = {
      id: Date.now(),
      title: uploadData.title,
      type: uploadData.type || "Document",
    };
    setResources((prev) => [toAdd, ...prev]);
    setUploadOpen(false);
    setUploadData({ title: "", type: "Document", file: null });
  };

  const handleOpenView = (res: any) => {
    setSelected(res);
    setViewOpen(true);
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
            <Badge variant="secondary">Teacher Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search resources..." className="w-64 pl-10" />
            </div>

            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>

            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src="/placeholder.svg?height=32&width=32"
                  alt="Teacher"
                />
                <AvatarFallback>TC</AvatarFallback>
              </Avatar>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 border-r border-border bg-card">
          <nav className="space-y-2 p-4">
            <Link href="/teacher">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/teacher/my-classes">
              <Button variant="ghost" className="w-full justify-start">
                <BookOpen className="mr-2 h-4 w-4" />
                My Classes
              </Button>
            </Link>
            <Link href="/teacher/assignments">
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Assignments
              </Button>
            </Link>
            <Link href="/teacher/attendance">
              <Button variant="ghost" className="w-full justify-start">
                <CheckCircle className="mr-2 h-4 w-4" />
                Attendance
              </Button>
            </Link>
            <Link href="/teacher/schedule">
              <Button variant="ghost" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start bg-primary/10 text-primary"
            >
              <FileText className="mr-2 h-4 w-4" />
              Resources
            </Button>
            <Link href="/teacher/settings">
              <Button variant="ghost" className="w-full justify-start">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Resources</h1>
                <p className="text-muted-foreground">
                  Upload and manage teaching materials
                </p>
              </div>
              <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setUploadOpen(true)}>Upload Resource</Button>
                </DialogTrigger>
                <DialogContent>
                  <UIDialogHeader>
                    <DialogTitle>Upload Resource</DialogTitle>
                    <DialogDescription>Provide a title, select type, and choose a file to upload.</DialogDescription>
                  </UIDialogHeader>
                  <div className="space-y-4 py-2">
                    <div className="space-y-2">
                      <Label htmlFor="res-title">Title</Label>
                      <Input
                        id="res-title"
                        placeholder="e.g., CS101 - Week 5 Slides"
                        value={uploadData.title}
                        onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="res-type">Type</Label>
                        <Input
                          id="res-type"
                          placeholder="e.g., Slides, Document, Video"
                          value={uploadData.type}
                          onChange={(e) => setUploadData({ ...uploadData, type: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="res-file">File</Label>
                        <Input
                          id="res-file"
                          type="file"
                          onChange={(e) => setUploadData({ ...uploadData, file: e.target.files?.[0] ?? null })}
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleUpload}>Upload</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((res) => (
                <Card
                  key={res.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{res.type}</Badge>
                    </div>
                    <CardTitle className="text-lg">{res.title}</CardTitle>
                    <CardDescription>
                      Shared with enrolled students
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      <Button size="sm" className="w-full" onClick={() => handleOpenView(res)}>
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full bg-transparent"
                      >
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
      {/* View Resource Modal */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent>
          <UIDialogHeader>
            <DialogTitle>{selected ? selected.title : "Resource"}</DialogTitle>
            <DialogDescription>Preview and actions for this resource.</DialogDescription>
          </UIDialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Title</Label>
                <div className="text-sm text-muted-foreground">{selected?.title ?? "—"}</div>
              </div>
              <div className="space-y-1">
                <Label>Type</Label>
                <div className="text-sm text-muted-foreground">{selected?.type ?? "—"}</div>
              </div>
            </div>
            <div className="border rounded-md p-4 text-sm text-muted-foreground">
              Preview is not available in this demo. You can download or share this file.
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline">Download</Button>
              <Button size="sm" variant="outline">Copy Share Link</Button>
              <Button size="sm" variant="destructive">Delete</Button>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
