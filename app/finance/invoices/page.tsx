"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"

export default function FinanceInvoicesPage() {
  const [q, setQ] = useState("")

  const invoices = useMemo(
    () => [
      { id: 1001, student: "Alice Johnson", sid: "STU2024001", total: 2500, created: "Dec 01, 2024", paid: true },
      { id: 1002, student: "Bob Smith", sid: "STU2024002", total: 1200, created: "Dec 05, 2024", paid: false },
      { id: 1003, student: "Carol Davis", sid: "STU2024003", total: 3000, created: "Dec 10, 2024", paid: false },
    ],
    []
  )

  const filtered = invoices.filter(i => [String(i.id), i.student, i.sid].join(" ").toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-muted-foreground">Issue and track student invoices</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search by # or student..." value={q} onChange={e => setQ(e.target.value)} />
          <Button><Plus className="h-4 w-4 mr-2"/>New Invoice</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Invoices</CardTitle>
          <CardDescription>Recent invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(inv => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono">INV-{inv.id}</TableCell>
                  <TableCell>
                    <div className="leading-tight">
                      <div className="font-medium">{inv.student}</div>
                      <div className="text-xs text-muted-foreground">{inv.sid}</div>
                    </div>
                  </TableCell>
                  <TableCell>${inv.total.toLocaleString()}</TableCell>
                  <TableCell>{inv.created}</TableCell>
                  <TableCell>
                    <Badge variant={inv.paid ? "default" : "secondary"}>{inv.paid ? "Paid" : "Unpaid"}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
