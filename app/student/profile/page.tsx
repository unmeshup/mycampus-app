"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award, Calendar, Mail, Phone, MapPin, GraduationCap, Edit } from "lucide-react"
import Link from "next/link"

// Mock user data
const studentProfile = {
  name: "John Doe",
  studentId: "CS2021032",
  email: "john.doe@university.edu",
  phone: "+1 (555) 123-4567",
  department: "Computer Science",
  year: "Senior (4th Year)",
  gpa: "3.85",
  location: "San Francisco, CA",
  enrollmentDate: "September 2021",
  expectedGraduation: "May 2025",
  bio: "Passionate computer science student with interests in machine learning and web development. Actively seeking internship opportunities in software engineering.",
}

const achievements = [
  { title: "Best Research Paper Award", category: "Academic", status: "validated", date: "2024-12-15" },
  { title: "Dean's List - Fall 2024", category: "Academic", status: "validated", date: "2024-12-01" },
  { title: "Published Article in IEEE Journal", category: "Research", status: "validated", date: "2024-09-30" },
]

const stats = [
  { label: "Total Achievements", value: "24" },
  { label: "Validated", value: "18" },
  { label: "GPA", value: "3.85" },
  { label: "Years Enrolled", value: "3+" },
]

export default function StudentProfilePage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="student" userName="John Doe" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">JD</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{studentProfile.name}</h1>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{studentProfile.studentId}</span>
                    <span>•</span>
                    <Badge variant="outline">{studentProfile.department}</Badge>
                    <span>•</span>
                    <span>{studentProfile.year}</span>
                  </div>
                </div>
                <Button asChild>
                  <Link href="/student/settings">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Link>
                </Button>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{studentProfile.bio}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{studentProfile.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{studentProfile.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{studentProfile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Enrolled: {studentProfile.enrollmentDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Expected: {studentProfile.expectedGraduation}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6 text-center">
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="achievements" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recent Achievements</h2>
              <Button variant="outline" size="sm" asChild>
                <Link href="/student/dashboard">View All</Link>
              </Button>
            </div>
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{achievement.title}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="outline">{achievement.category}</Badge>
                        <span>•</span>
                        <span>{achievement.date}</span>
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">Validated</Badge>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="activity">
            <Card className="p-12 text-center">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Activity Timeline</h3>
              <p className="text-muted-foreground">Your recent activities will appear here</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
