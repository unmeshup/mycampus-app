"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Award, ArrowLeft, Calendar, Building, Tag, FileText, Download, User, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Mock achievement data for review
const achievement = {
  id: 2,
  student: "Jane Smith",
  studentId: "CS2021045",
  studentEmail: "jane.smith@university.edu",
  title: "Hackathon Winner - TechFest 2024",
  category: "Extracurricular",
  date: "2024-11-20",
  submittedDate: "2024-11-22",
  description:
    "First place in 24-hour coding competition with innovative mobile app for sustainable shopping. Developed a full-stack application that helps users make environmentally conscious purchasing decisions. The app features barcode scanning, product sustainability ratings, and personalized recommendations.",
  organizer: "TechFest Organizing Committee",
  skills: ["Mobile Development", "React Native", "Node.js", "Team Leadership"],
  documents: [
    { name: "Winner_Certificate.pdf", size: "1.2 MB", url: "#" },
    { name: "Project_Screenshots.pdf", size: "3.5 MB", url: "#" },
    { name: "Team_Photo.jpg", size: "850 KB", url: "#" },
  ],
}

export default function ReviewAchievementPage() {
  const [feedback, setFeedback] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)

  const handleValidate = () => {
    // Handle validation logic
    setShowSuccess(true)
    setTimeout(() => {
      // Redirect or update UI
    }, 2000)
  }

  const handleReject = () => {
    // Handle rejection logic
    if (!feedback.trim()) {
      alert("Please provide feedback before rejecting")
      return
    }
    setShowSuccess(true)
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="faculty" userName="Dr. Sarah Johnson" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/faculty/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>

        {showSuccess && (
          <Card className="p-4 mb-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
            <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
              <CheckCircle className="h-5 w-5" />
              <p className="font-medium">Achievement reviewed successfully!</p>
            </div>
          </Card>
        )}

        {/* Student Info Card */}
        <Card className="p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <User className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-1">{achievement.student}</h2>
              <p className="text-sm text-muted-foreground">{achievement.studentId}</p>
              <p className="text-sm text-muted-foreground">{achievement.studentEmail}</p>
            </div>
          </div>
          <Badge variant="secondary">Submitted on {achievement.submittedDate}</Badge>
        </Card>

        {/* Achievement Details Card */}
        <Card className="p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">{achievement.title}</h1>
              <Badge variant="outline">{achievement.category}</Badge>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Achievement Date:</span>
              <span className="font-medium">{achievement.date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Organizer:</span>
              <span className="font-medium">{achievement.organizer}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Skills & Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {achievement.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Supporting Documents */}
        <Card className="p-6 mb-6">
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
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Review Form */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Faculty Feedback</h2>
          <div className="space-y-2">
            <Label htmlFor="feedback">Provide feedback or comments (required for rejection)</Label>
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Enter your feedback for the student..."
              rows={5}
            />
            <p className="text-xs text-muted-foreground">
              Your feedback will be visible to the student and helps them understand the validation decision.
            </p>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={handleValidate}>
            <CheckCircle className="h-4 w-4 mr-2" />
            Validate Achievement
          </Button>
          <Button variant="destructive" className="flex-1" onClick={handleReject}>
            <XCircle className="h-4 w-4 mr-2" />
            Request Revision
          </Button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-200">
            <span className="font-medium">Review Guidelines:</span> Verify all documents are authentic, ensure the
            achievement aligns with the category, and provide constructive feedback to help students grow.
          </p>
        </div>
      </div>
    </div>
  )
}
