"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Award, ArrowLeft, Calendar, Building, Tag, FileText, Download, Edit, Trash2, CheckCircle } from "lucide-react"
import Link from "next/link"

// Mock achievement data
const achievement = {
  id: 1,
  title: "Best Research Paper Award",
  category: "Academic",
  date: "2024-12-15",
  status: "validated",
  description:
    "Awarded for outstanding research in Machine Learning and its applications in healthcare diagnostics. The paper demonstrated novel approaches to image classification with 95% accuracy improvement over existing methods.",
  organizer: "IEEE International Conference",
  validatedBy: "Dr. Sarah Johnson",
  validatedDate: "2024-12-16",
  skills: ["Machine Learning", "Research", "Healthcare AI", "Data Analysis"],
  documents: [
    { name: "Certificate.pdf", size: "2.4 MB", url: "#" },
    { name: "Research_Paper.pdf", size: "1.8 MB", url: "#" },
  ],
  feedback: "Excellent work! Your research demonstrates strong analytical skills and innovation.",
}

export default function AchievementDetailPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="student" userName="John Doe" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/student/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>

        {/* Header Card */}
        <Card className="p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-4 flex-1">
              <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Award className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold mb-2">{achievement.title}</h1>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{achievement.category}</Badge>
                  <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/20">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Validated
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" asChild>
                <Link href={`/student/achievements/${achievement.id}/edit`}>
                  <Edit className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="icon">
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Date:</span>
              <span className="font-medium">{achievement.date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Organizer:</span>
              <span className="font-medium">{achievement.organizer}</span>
            </div>
          </div>
        </Card>

        {/* Description */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">Description</h2>
          <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
        </Card>

        {/* Validation Info */}
        {achievement.status === "validated" && (
          <Card className="p-6 mb-6 border-green-200 dark:border-green-900 bg-green-50/50 dark:bg-green-950/20">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 dark:text-green-100 mb-1">
                  Validated by {achievement.validatedBy}
                </h3>
                <p className="text-sm text-green-800 dark:text-green-200 mb-2">
                  Validated on {achievement.validatedDate}
                </p>
                {achievement.feedback && (
                  <>
                    <p className="text-sm font-medium text-green-900 dark:text-green-100 mb-1">Faculty Feedback:</p>
                    <p className="text-sm text-green-800 dark:text-green-200">{achievement.feedback}</p>
                  </>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Skills/Tags */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Tag className="h-5 w-5" />
            Skills & Tags
          </h2>
          <div className="flex flex-wrap gap-2">
            {achievement.skills.map((skill, index) => (
              <Badge key={index} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Documents */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Supporting Documents
          </h2>
          <div className="space-y-3">
            {achievement.documents.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.size}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
