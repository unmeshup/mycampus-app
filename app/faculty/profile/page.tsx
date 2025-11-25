"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Edit, BookOpen } from "lucide-react"
import Link from "next/link"

const facultyProfile = {
  name: "Dr. Sarah Johnson",
  title: "Associate Professor",
  department: "Computer Science",
  email: "sarah.johnson@university.edu",
  phone: "+1 (555) 987-6543",
  office: "Engineering Building, Room 304",
  officeHours: "Tuesday & Thursday, 2-4 PM",
  researchInterests: ["Machine Learning", "Computer Vision", "AI Ethics"],
  education: [
    { degree: "Ph.D. in Computer Science", institution: "MIT", year: "2015" },
    { degree: "M.S. in Computer Science", institution: "Stanford University", year: "2010" },
  ],
  bio: "Dr. Sarah Johnson is an Associate Professor specializing in machine learning and computer vision. With over 50 published papers and 10 years of teaching experience, she is passionate about mentoring students and advancing research in ethical AI.",
}

const stats = [
  { label: "Students Mentored", value: "120+" },
  { label: "Achievements Validated", value: "340" },
  { label: "Blog Articles", value: "15" },
  { label: "Research Papers", value: "52" },
]

const recentBlogs = [
  { title: "Research Methods in Computer Science", date: "2024-12-05", views: 234 },
  { title: "Ethical Considerations in AI Development", date: "2024-11-18", views: 412 },
]

export default function FacultyProfilePage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="faculty" userName="Dr. Sarah Johnson" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">SJ</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{facultyProfile.name}</h1>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <Badge variant="outline">{facultyProfile.title}</Badge>
                    <span>•</span>
                    <span className="text-muted-foreground">{facultyProfile.department}</span>
                  </div>
                </div>
                <Button asChild>
                  <Link href="/faculty/settings">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Link>
                </Button>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{facultyProfile.bio}</p>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{facultyProfile.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{facultyProfile.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{facultyProfile.office}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{facultyProfile.officeHours}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6 text-center">
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="about" className="space-y-6">
          <TabsList>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="blogs">Blog Articles</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Research Interests</h2>
              <div className="flex flex-wrap gap-2">
                {facultyProfile.researchInterests.map((interest, index) => (
                  <Badge key={index} variant="secondary">
                    {interest}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Education
              </h2>
              <div className="space-y-4">
                {facultyProfile.education.map((edu, index) => (
                  <div key={index}>
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution} • {edu.year}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="blogs" className="space-y-4">
            {recentBlogs.map((blog, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{blog.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{blog.date}</span>
                        <span>•</span>
                        <span>{blog.views} views</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/blogs/${index + 1}`}>Read</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
