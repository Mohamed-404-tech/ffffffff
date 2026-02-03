"use client"

import * as React from "react"
import { startOfWeek, addDays, isWithinInterval } from "date-fns"
import { DateRange } from "react-day-picker"
import { CalendarDays, Sparkles } from "lucide-react"
import { AddLeaveForm } from "@/components/add-leave-form"
import { WeeklySchedule } from "@/components/weekly-schedule"
import { SmartFilters } from "@/components/smart-filters"
import { StatsCards } from "@/components/stats-cards"
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/hooks/use-toast"

interface LeaveEntry {
  id: string
  employee: string
  employeeName: string
  date: Date
  remarks?: string
}

// Sample initial data
const initialLeaves: LeaveEntry[] = [
  {
    id: "1",
    employee: "sarah-johnson",
    employeeName: "Sarah Johnson",
    date: addDays(startOfWeek(new Date(), { weekStartsOn: 0 }), 0),
    remarks: "Family vacation",
  },
  {
    id: "2",
    employee: "michael-chen",
    employeeName: "Michael Chen",
    date: addDays(startOfWeek(new Date(), { weekStartsOn: 0 }), 1),
    remarks: "Medical appointment",
  },
  {
    id: "3",
    employee: "emily-davis",
    employeeName: "Emily Davis",
    date: addDays(startOfWeek(new Date(), { weekStartsOn: 0 }), 2),
  },
  {
    id: "4",
    employee: "james-wilson",
    employeeName: "James Wilson",
    date: addDays(startOfWeek(new Date(), { weekStartsOn: 0 }), 2),
    remarks: "Personal day",
  },
  {
    id: "5",
    employee: "olivia-brown",
    employeeName: "Olivia Brown",
    date: addDays(startOfWeek(new Date(), { weekStartsOn: 0 }), 3),
  },
  {
    id: "6",
    employee: "william-taylor",
    employeeName: "William Taylor",
    date: addDays(startOfWeek(new Date(), { weekStartsOn: 0 }), 4),
    remarks: "Conference attendance",
  },
]

export default function LeaveManagementDashboard() {
  const [leaves, setLeaves] = React.useState<LeaveEntry[]>(initialLeaves)
  const [weekStart, setWeekStart] = React.useState<Date>(
    startOfWeek(new Date(), { weekStartsOn: 0 })
  )
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: weekStart,
    to: addDays(weekStart, 4),
  })
  const [isLoading, setIsLoading] = React.useState(false)
  const { toast } = useToast()

  const handleAddLeave = (leave: {
    employee: string
    employeeName: string
    date: Date
    remarks?: string
  }) => {
    const newLeave: LeaveEntry = {
      id: Date.now().toString(),
      ...leave,
    }
    setLeaves((prev) => [...prev, newLeave])
  }

  const handleRemoveLeave = (id: string) => {
    setLeaves((prev) => prev.filter((leave) => leave.id !== id))
    toast({
      title: "Leave Removed",
      description: "The leave entry has been removed.",
      className: "bg-card border-border",
    })
  }

  const handleLoadWeek = () => {
    setIsLoading(true)
    // Simulate loading
    setTimeout(() => {
      if (dateRange?.from) {
        setWeekStart(startOfWeek(dateRange.from, { weekStartsOn: 0 }))
      }
      setIsLoading(false)
      toast({
        title: "Week Loaded",
        description: "The weekly schedule has been updated.",
        className: "bg-primary text-primary-foreground border-primary",
      })
    }, 800)
  }

  const handleExportPDF = () => {
    toast({
      title: "Export Started",
      description: "Your PDF is being generated...",
      className: "bg-card border-border",
    })
    // Simulate PDF generation
    setTimeout(() => {
      toast({
        title: "Export Complete",
        description: "Your PDF has been downloaded.",
        className: "bg-primary text-primary-foreground border-primary",
      })
    }, 1500)
  }

  // Filter leaves for current week
  const weekLeaves = leaves.filter((leave) => {
    const leaveDate = new Date(leave.date)
    return isWithinInterval(leaveDate, {
      start: weekStart,
      end: addDays(weekStart, 4),
    })
  })

  // Calculate unique employees on leave
  const uniqueEmployees = new Set(weekLeaves.map((leave) => leave.employee))

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-bl from-primary/10 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-accent/10 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative">
        {/* Header */}
        <header className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
                  <CalendarDays className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Leave Management</h1>
                  <p className="text-sm text-muted-foreground">Weekly Schedule Dashboard</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  Manage your team&apos;s time off
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Stats Section */}
          <section className="mb-8">
            <StatsCards 
              totalLeaves={weekLeaves.length} 
              employeesOnLeave={uniqueEmployees.size} 
            />
          </section>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Sidebar - Forms and Filters */}
            <div className="space-y-6">
              <AddLeaveForm onAddLeave={handleAddLeave} />
              <SmartFilters
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
                onLoadWeek={handleLoadWeek}
                onExportPDF={handleExportPDF}
                isLoading={isLoading}
              />
            </div>

            {/* Main Content - Weekly Schedule */}
            <div className="lg:col-span-2">
              <WeeklySchedule
                leaves={weekLeaves}
                weekStart={weekStart}
                onRemoveLeave={handleRemoveLeave}
              />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/50 bg-card/30 backdrop-blur-xl mt-8">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                &copy; 2026 Leave Management System. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Built with modern web technologies
                </span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <Toaster />
    </div>
  )
}
