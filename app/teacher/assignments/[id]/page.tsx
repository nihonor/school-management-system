"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { FileText, Calendar, BookOpen, Users, FileCheck } from "lucide-react";

export default function AssignmentDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  
  // Mock data - in a real app, this would come from an API
  const assignment = {
    id: params.id,
    title: "MATH301 - Problem Set 4",
    course: "Advanced Mathematics",
    description: "Solve the following calculus problems. Show all your work for full credit. Submit your solutions as a PDF file.",
    dueDate: "2024-09-30",
    totalMarks: 100,
    submissions: 24,
    created: "2024-09-15",
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <Button variant="ghost" onClick={() => router.back()} className="mb-2">
              ← Back to Assignments
            </Button>
            <h1 className="text-2xl font-bold">{assignment.title}</h1>
            <p className="text-muted-foreground">{assignment.course}</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">Edit</Button>
            <Button>Grade Submissions</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Assignment Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">Description</h3>
                    <p className="text-muted-foreground">{assignment.description}</p>
                  </div>
                  <div className="border-t pt-4">
                    <h3 className="font-medium mb-2">Instructions</h3>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      <li>Submit your solution as a PDF file</li>
                      <li>Show all your work for full credit</li>
                      <li>Name your file as: LastName_FirstName_PS4.pdf</li>
                      <li>Late submissions will be penalized 10% per day</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Submissions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {assignment.submissions} students have submitted their work
                  </p>
                  <Button variant="outline" className="w-full">
                    <FileCheck className="mr-2 h-4 w-4" />
                    View All Submissions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Assignment Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Course</p>
                      <p>{assignment.course}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Due Date</p>
                      <p>{new Date(assignment.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Total Marks</p>
                      <p>{assignment.totalMarks}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Submissions</p>
                      <p>{assignment.submissions}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full">
                  Download All Submissions
                </Button>
                <Button variant="outline" className="w-full">
                  Post Grades
                </Button>
                <Button variant="outline" className="w-full text-destructive">
                  Delete Assignment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
