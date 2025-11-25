"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, User, Award, TrendingUp } from "lucide-react"
import Link from "next/link"

// Mock student data
const students = [
  {
    id: 1,
    name: "John Doe",
    studentId: "CS2021032",
    email: "john.doe@university.edu",
    totalAchievements: 24,
    validated: 18,
    pending: 4,
    lastActivity: "2024-12-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    studentId: "CS2021045",
    email: "jane.smith@university.edu",
    totalAchievements: 19,
    validated: 15,
    pending: 2,
    lastActivity: "2024-11-22",
  },
  {
    id: 3,
    name: "Michael Brown",
    studentId: "CS2021067",
    email: "michael.brown@university.edu",
    totalAchievements: 31,
    validated: 28,
    pending: 1,
    lastActivity: "2024-12-10",
  },
]

export default function FacultyStudentsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="faculty" userName="Dr. Sarah Johnson" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Student Progress</h1>
          <p className="text-muted-foreground">View and track student achievement progress</p>
        </div>

        {/* Search and Filter */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search students..." className="pl-10" />
            </div>
            <Button variant="outline" className="sm:w-auto bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </Card>

        {/* Students List */}
        <div className="grid gap-4">
          {students.map((student) => (
            <Card key={student.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold mb-1">{student.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {student.studentId} • {student.email}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Total:</span>
                        <span className="font-medium">{student.totalAchievements}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                          {student.validated} Validated
                        </Badge>
                      </div>
                      {student.pending > 0 && (
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">
                            {student.pending} Pending
                          </Badge>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <TrendingUp className="h-4 w-4" />
                        Last active: {student.lastActivity}
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="outline" asChild>
                  <Link href={`/faculty/students/${student.id}`}>View Profile</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
