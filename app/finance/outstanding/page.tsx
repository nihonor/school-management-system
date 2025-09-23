"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function FinanceOutstandingPage() {
  const [q, setQ] = useState("")

  const rows = useMemo(
    () => [
      { id: 1, studentId: "STU2024005", name: "Emma Brown", totalDue: 4500, overdueDays: 15, lastPayment: "Nov 30, 2024", feeType: "Tuition + Lab", semester: "Fall 2024" },
      { id: 2, studentId: "STU2024006", name: "Frank Miller", totalDue: 2800, overdueDays: 8, lastPayment: "Dec 8, 2024", feeType: "Tuition", semester: "Fall 2024" },
      { id: 3, studentId: "STU2024007", name: "Grace Lee", totalDue: 1500, overdueDays: 22, lastPayment: "Nov 24, 2024", feeType: "Hostel Fee", semester: "Fall 2024" },
    ],
    []
  )

  const filtered = rows.filter(r => [r.studentId, r.name, r.feeType, r.semester].join(" ").toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Outstanding Fees</h1>
          <p className="text-muted-foreground">Students with pending balances</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} />
          <Button>Send Reminders</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Outstanding List</CardTitle>
          <CardDescription>Overdue and pending payments</CardDescription>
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(fee => (
                <TableRow key={fee.id}>
                  <TableCell>
                    <div className="leading-tight">
                      <div className="font-medium">{fee.name}</div>
                      <div className="text-xs text-muted-foreground">{fee.studentId}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-red-600">${fee.totalDue.toLocaleString()}</TableCell>
                  <TableCell>{fee.feeType}</TableCell>
                  <TableCell>
                    <Badge variant={fee.overdueDays > 15 ? "destructive" : fee.overdueDays > 7 ? "default" : "secondary"}>
                      {fee.overdueDays} days
                    </Badge>
                  </TableCell>
                  <TableCell>{fee.lastPayment}</TableCell>
                  <TableCell>{fee.semester}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
