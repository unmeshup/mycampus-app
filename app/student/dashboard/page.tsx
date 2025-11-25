"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Award, Plus, Search, Filter, TrendingUp, Trophy, FileText, Clock } from "lucide-react"
import Link from "next/link"

// Mock data for achievements
const achievements = [
  {
    id: 1,
    title: "Best Research Paper Award",
    category: "Academic",
    date: "2024-12-15",
    status: "validated",
    description: "Awarded for outstanding research in Machine Learning",
    validatedBy: "Dr. Sarah Johnson",
  },
  {
    id: 2,
    title: "Hackathon Winner - TechFest 2024",
    category: "Extracurricular",
    date: "2024-11-20",
    status: "pending",
    description: "First place in 24-hour coding competition",
  },
  {
    id: 3,
    title: "Dean's List - Fall 2024",
    category: "Academic",
    date: "2024-12-01",
    status: "validated",
    description: "Achieved GPA above 3.8 for the semester",
    validatedBy: "Academic Office",
  },
  {
    id: 4,
    title: "Volunteer Leadership - Community Service",
    category: "Extracurricular",
    date: "2024-10-15",
    status: "rejected",
    description: "Led 50+ hour community service initiative",
    feedback: "Please provide additional documentation",
  },
  {
    id: 5,
    title: "Published Article in IEEE Journal",
    category: "Research",
    date: "2024-09-30",
    status: "validated",
    description: "Co-authored research paper on AI applications",
    validatedBy: "Dr. Michael Chen",
  },
]

const stats = [
  { label: "Total Achievements", value: "24", icon: Award, color: "text-blue-600" },
  { label: "Validated", value: "18", icon: Trophy, color: "text-green-600" },
  { label: "Pending Review", value: "4", icon: Clock, color: "text-yellow-600" },
  { label: "This Month", value: "3", icon: TrendingUp, color: "text-purple-600" },
]

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="student" userName="John Doe" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-balance">My Achievements</h1>
            <p className="text-muted-foreground mt-1">Track and manage your academic accomplishments</p>
          </div>
          <Button asChild>
            <Link href="/student/achievements/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Achievement
            </Link>
          </Button>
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

        {/* Filters and Search */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search achievements..." className="pl-10" />
            </div>
            <Button variant="outline" className="sm:w-auto bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </Card>

        {/* Achievements List */}
        <div className="space-y-4">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Award className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold mb-1">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <Badge variant="outline">{achievement.category}</Badge>
                        <span className="text-muted-foreground">{achievement.date}</span>
                        {achievement.validatedBy && (
                          <span className="text-muted-foreground">Validated by {achievement.validatedBy}</span>
                        )}
                      </div>
                      {achievement.feedback && (
                        <div className="mt-3 p-3 bg-muted rounded-lg">
                          <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">Feedback: </span>
                            {achievement.feedback}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    className={
                      achievement.status === "validated"
                        ? "bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20"
                        : achievement.status === "pending"
                          ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-500/20"
                          : "bg-red-500/10 text-red-700 dark:text-red-400 hover:bg-red-500/20"
                    }
                  >
                    {achievement.status === "validated"
                      ? "Validated"
                      : achievement.status === "pending"
                        ? "Pending"
                        : "Needs Review"}
                  </Badge>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/student/achievements/${achievement.id}`}>
                      <FileText className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State (hidden when there are achievements) */}
        {achievements.length === 0 && (
          <Card className="p-12 text-center">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No achievements yet</h3>
            <p className="text-muted-foreground mb-6">Start adding your accomplishments to build your profile</p>
            <Button asChild>
              <Link href="/student/achievements/new">
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Achievement
              </Link>
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
