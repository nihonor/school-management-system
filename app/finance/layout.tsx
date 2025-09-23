"use client"

import Link from "next/link"
import { ReactNode, useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  GraduationCap,
  Search,
  Bell,
  Settings,
  LogOut,
  DollarSign,
  CreditCard,
  TrendingUp,
  FileText,
  AlertCircle,
  Receipt,
} from "lucide-react"

export default function FinanceLayout({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">EduManage</span>
            </Link>
            <Badge variant="secondary">Finance Portal</Badge>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search transactions, students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>

            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Finance" />
                    <AvatarFallback>FN</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Maria Rodriguez</p>
                    <p className="text-xs leading-none text-muted-foreground">Finance Officer</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card">
          <nav className="space-y-2 p-4">
            <Link href="/finance">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance') ? 'bg-primary/10 text-primary' : ''}`}>
                <TrendingUp className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/finance/transactions">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance/transactions') ? 'bg-primary/10 text-primary' : ''}`}>
                <CreditCard className="mr-2 h-4 w-4" />
                Transactions
              </Button>
            </Link>
            <Link href="/finance/outstanding">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance/outstanding') ? 'bg-primary/10 text-primary' : ''}`}>
                <AlertCircle className="mr-2 h-4 w-4" />
                Outstanding Fees
              </Button>
            </Link>
            <Link href="/finance/fee-structure">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance/fee-structure') ? 'bg-primary/10 text-primary' : ''}`}>
                <DollarSign className="mr-2 h-4 w-4" />
                Fee Structure
              </Button>
            </Link>
            <Link href="/finance/invoices">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance/invoices') ? 'bg-primary/10 text-primary' : ''}`}>
                <Receipt className="mr-2 h-4 w-4" />
                Invoices
              </Button>
            </Link>
            <Link href="/finance/reports">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance/reports') ? 'bg-primary/10 text-primary' : ''}`}>
                <FileText className="mr-2 h-4 w-4" />
                Reports
              </Button>
            </Link>
            <Link href="/finance/settings">
              <Button variant="ghost" className={`w-full justify-start ${isActive('/finance/settings') ? 'bg-primary/10 text-primary' : ''}`}>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
