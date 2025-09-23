"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download } from "lucide-react"

export default function FinanceTransactionsPage() {
  const [q, setQ] = useState("")

  const transactions = useMemo(
    () => [
      { ref: "TXN001234", student: "Alice Johnson", id: "STU2024001", amount: 2500, method: "Card", status: "Completed", date: "Dec 16, 2024" },
      { ref: "TXN001235", student: "Bob Smith", id: "STU2024002", amount: 1200, method: "Bank", status: "Completed", date: "Dec 15, 2024" },
      { ref: "TXN001236", student: "Carol Davis", id: "STU2024003", amount: 3000, method: "Check", status: "Pending", date: "Dec 14, 2024" },
    ],
    []
  )

  const filtered = transactions.filter(t =>
    [t.ref, t.student, t.id, t.method, t.status].join(" ").toLowerCase().includes(q.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-muted-foreground">Complete transaction history</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} />
          <Button variant="outline"><Download className="h-4 w-4 mr-2"/>Export</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Transactions</CardTitle>
          <CardDescription>Latest recorded payments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(row => (
                <TableRow key={row.ref}>
                  <TableCell className="font-mono text-xs">{row.ref}</TableCell>
                  <TableCell>
                    <div className="leading-tight">
                      <div className="font-medium">{row.student}</div>
                      <div className="text-xs text-muted-foreground">{row.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>${row.amount.toLocaleString()}</TableCell>
                  <TableCell>{row.method}</TableCell>
                  <TableCell>{row.status}</TableCell>
                  <TableCell>{row.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
