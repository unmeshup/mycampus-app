"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Clock, CheckCircle, XCircle, Users, FileCheck } from "lucide-react"
import Link from "next/link"

const pendingAchievements = [
  {
    id: 2,
    student: "Jane Smith",
    studentId: "CS2021045",
    title: "Hackathon Winner - TechFest 2024",
    category: "Extracurricular",
    date: "2024-11-20",
    submittedDate: "2024-11-22",
    description: "First place in 24-hour coding competition with innovative mobile app",
  },
  {
    id: 6,
    student: "Michael Brown",
    studentId: "CS2021067",
    title: "Google Summer of Code 2024",
    category: "Research",
    date: "2024-08-30",
    submittedDate: "2024-09-01",
    description: "Contributed to open-source ML library with 2000+ lines of code",
  },
  {
    id: 7,
    student: "Emily Davis",
    studentId: "CS2022012",
    title: "Best Paper Presentation",
    category: "Academic",
    date: "2024-10-15",
    submittedDate: "2024-10-17",
    description: "Outstanding presentation at National Student Conference",
  },
]

const recentlyReviewed = [
  {
    id: 1,
    student: "John Doe",
    studentId: "CS2021032",
    title: "Best Research Paper Award",
    category: "Academic",
    status: "validated",
    reviewedDate: "2024-12-16",
  },
  {
    id: 4,
    student: "Sarah Wilson",
    studentId: "CS2021089",
    title: "Volunteer Leadership - Community Service",
    category: "Extracurricular",
    status: "rejected",
    reviewedDate: "2024-12-15",
  },
  {
    id: 5,
    student: "David Martinez",
    studentId: "CS2020056",
    title: "Published Article in IEEE Journal",
    category: "Research",
    status: "validated",
    reviewedDate: "2024-12-14",
  },
]

const stats = [
  { label: "Pending Reviews", value: "12", icon: Clock, color: "text-yellow-600" },
  { label: "Validated Today", value: "5", icon: CheckCircle, color: "text-green-600" },
  { label: "Total Students", value: "48", icon: Users, color: "text-blue-600" },
  { label: "This Month", value: "34", icon: FileCheck, color: "text-purple-600" },
]

export default function FacultyDashboard() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="faculty" userName="Dr. Sarah Johnson" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Achievement Validation</h1>
          <p className="text-muted-foreground">Review and validate student accomplishments</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Tabs for different views */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList>
            <TabsTrigger value="pending" className="gap-2">
              <Clock className="h-4 w-4" />
              Pending Reviews
              <Badge variant="secondary" className="ml-1">
                {pendingAchievements.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="reviewed">Recently Reviewed</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-6">
            {/* Search and Filter */}
            <Card className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search by student name or achievement..." className="pl-10" />
                </div>
                <Button variant="outline" className="sm:w-auto bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </Card>

            {/* Pending Achievements List */}
            <div className="space-y-4">
              {pendingAchievements.map((achievement) => (
                <Card key={achievement.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">{achievement.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">{achievement.student}</span>
                            <span>•</span>
                            <span>{achievement.studentId}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <Badge variant="outline">{achievement.category}</Badge>
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Submitted {achievement.submittedDate}
                        </span>
                        <span className="text-muted-foreground">Achievement Date: {achievement.date}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button asChild>
                        <Link href={`/faculty/review/${achievement.id}`}>Review</Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {pendingAchievements.length === 0 && (
              <Card className="p-12 text-center">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                <p className="text-muted-foreground">No pending achievements to review at the moment</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="reviewed" className="space-y-4">
            {recentlyReviewed.map((achievement) => (
              <Card key={achievement.id} className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{achievement.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <span className="font-medium text-foreground">{achievement.student}</span>
                      <span>•</span>
                      <span>{achievement.studentId}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <Badge variant="outline">{achievement.category}</Badge>
                      <span className="text-muted-foreground">Reviewed {achievement.reviewedDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={
                        achievement.status === "validated"
                          ? "bg-green-500/10 text-green-700 dark:text-green-400"
                          : "bg-red-500/10 text-red-700 dark:text-red-400"
                      }
                    >
                      {achievement.status === "validated" ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Validated
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3 w-3 mr-1" />
                          Rejected
                        </>
                      )}
                    </Badge>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/faculty/review/${achievement.id}`}>View</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
