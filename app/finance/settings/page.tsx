"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function FinanceSettingsPage() {
  const [autoReminders, setAutoReminders] = useState(true)
  const [reminderDays, setReminderDays] = useState(7)
  const [currency, setCurrency] = useState("USD")

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Finance Settings</h1>
          <p className="text-muted-foreground">Configure finance portal preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Reminders</CardTitle>
            <CardDescription>Automated communications for overdue accounts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Enable Auto Reminders</Label>
                <p className="text-sm text-muted-foreground">Send reminder emails for outstanding fees</p>
              </div>
              <Switch checked={autoReminders} onCheckedChange={setAutoReminders} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reminderDays">Reminder Frequency (days)</Label>
              <Input id="reminderDays" type="number" min={1} value={reminderDays} onChange={e => setReminderDays(parseInt(e.target.value || '1', 10))} />
            </div>
            <Button>Save</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
            <CardDescription>Localization and display settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency Code</Label>
              <Input id="currency" value={currency} onChange={e => setCurrency(e.target.value)} placeholder="e.g. USD, RWF" />
            </div>
            <Button variant="outline">Apply</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
