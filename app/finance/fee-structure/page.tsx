"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"

export default function FinanceFeeStructurePage() {
  const [q, setQ] = useState("")
  const fees = useMemo(
    () => [
      { id: 1, category: "Tuition Fee", amount: 2500, frequency: "Per Semester", description: "Core academic instruction", applicableTo: "All Students" },
      { id: 2, category: "Lab Fee", amount: 800, frequency: "Per Semester", description: "Laboratory usage and materials", applicableTo: "Science Students" },
      { id: 3, category: "Library Fee", amount: 200, frequency: "Per Semester", description: "Library access and resources", applicableTo: "All Students" },
    ],
    []
  )
  const filtered = fees.filter(f => [f.category, f.description, f.applicableTo].join(" ").toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Fee Structure</h1>
          <p className="text-muted-foreground">Current fee categories and amounts</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} />
          <Button><Plus className="h-4 w-4 mr-2"/>Add Fee Category</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(fee => (
          <Card key={fee.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{fee.category}</CardTitle>
                <Badge variant="outline">${fee.amount}</Badge>
              </div>
              <CardDescription>{fee.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frequency:</span>
                  <span>{fee.frequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Applicable to:</span>
                  <span>{fee.applicableTo}</span>
                </div>
              </div>
              <div className="mt-4 flex space-x-2">
                <Button size="sm" variant="outline">Edit</Button>
                <Button size="sm" variant="outline">View Details</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
