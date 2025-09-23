"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useEventStore, useNotificationStore } from "@/lib/store"
import { CalendarPlus, Eye, Pencil, Trash2 } from "lucide-react"

export function AddEventDialog() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: new Date().toISOString().slice(0, 10),
    location: "",
  })
  const addEvent = useEventStore((s) => s.addEvent)
  const addNotification = useNotificationStore((s) => s.addNotification)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.date) return
    addEvent(form)
    addNotification({ title: "Event Added", message: `${form.title} scheduled on ${form.date}`, type: "success" })
    setOpen(false)
    setForm({ title: "", description: "", date: new Date().toISOString().slice(0, 10), location: "" })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <CalendarPlus className="mr-2 h-4 w-4" /> Add Event
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Add New Event</DialogTitle>
          <DialogDescription>Create an academic calendar event.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Title</Label>
            <Input className="col-span-3" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Date</Label>
            <Input type="date" className="col-span-3" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label className="text-right mt-2">Description</Label>
            <Textarea className="col-span-3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Location</Label>
            <Input className="col-span-3" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <DialogFooter>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function ViewEditEventDialogs({ event }: { event: { id: number; title: string; description: string; date: string; location: string } }) {
  const [viewOpen, setViewOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const updateEvent = useEventStore((s) => s.updateEvent)
  const deleteEvent = useEventStore((s) => s.deleteEvent)
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [form, setForm] = useState({ title: event.title, description: event.description, date: event.date, location: event.location })

  const onUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    updateEvent(event.id, form)
    addNotification({ title: "Event Updated", message: `${form.title} on ${form.date}`, type: "success" })
    setEditOpen(false)
  }

  const onDelete = () => {
    deleteEvent(event.id)
    addNotification({ title: "Event Deleted", message: `${event.title} removed`, type: "warning" })
    setViewOpen(false)
  }

  return (
    <div className="flex items-center justify-between p-3 border rounded-lg">
      <div className="space-y-1">
        <div className="font-medium">{event.title}</div>
        <div className="text-xs text-muted-foreground">{event.date} • {event.location}</div>
      </div>
      <div className="flex gap-2">
        <Dialog open={viewOpen} onOpenChange={setViewOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm"><Eye className="h-4 w-4 mr-1"/>View</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[520px]">
            <DialogHeader>
              <DialogTitle>{event.title}</DialogTitle>
              <DialogDescription>{event.date} • {event.location}</DialogDescription>
            </DialogHeader>
            <div className="text-sm whitespace-pre-wrap">{event.description || "No description"}</div>
            <DialogFooter>
              <Button variant="destructive" onClick={onDelete}><Trash2 className="h-4 w-4 mr-1"/>Delete</Button>
              <Button onClick={() => { setViewOpen(false); setEditOpen(true) }}><Pencil className="h-4 w-4 mr-1"/>Edit</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent className="sm:max-w-[520px]">
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
            </DialogHeader>
            <form onSubmit={onUpdate} className="space-y-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Title</Label>
                <Input className="col-span-3" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Date</Label>
                <Input type="date" className="col-span-3" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right mt-2">Description</Label>
                <Textarea className="col-span-3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Location</Label>
                <Input className="col-span-3" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <DialogFooter>
                <Button type="submit">Update</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
