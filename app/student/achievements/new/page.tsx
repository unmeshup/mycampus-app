"use client"

import type React from "react"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function NewAchievementPage() {
  const [files, setFiles] = useState<File[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="student" userName="John Doe" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/student/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Add New Achievement</h1>
          <p className="text-muted-foreground">Submit your accomplishment for faculty validation</p>
        </div>

        <Card className="p-6">
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Achievement Title *</Label>
              <Input id="title" placeholder="e.g., Best Research Paper Award" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                  <SelectItem value="extracurricular">Extracurricular</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                  <SelectItem value="leadership">Leadership</SelectItem>
                  <SelectItem value="competition">Competition</SelectItem>
                  <SelectItem value="publication">Publication</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date Achieved *</Label>
              <Input id="date" type="date" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed information about your achievement..."
                rows={5}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizer">Organized/Issued By</Label>
              <Input id="organizer" placeholder="e.g., IEEE, University Department, Event Name" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="certificate">Certificate/Proof of Achievement</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <input
                  id="certificate"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="certificate" className="cursor-pointer">
                  <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm font-medium mb-1">Click to upload files</p>
                  <p className="text-xs text-muted-foreground">PDF, JPG, or PNG up to 10MB</p>
                </label>
                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="text-sm text-left bg-muted px-3 py-2 rounded">
                        {file.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Skills/Tags</Label>
              <Input id="skills" placeholder="e.g., Leadership, Research, Machine Learning (comma separated)" />
              <p className="text-xs text-muted-foreground">
                Add relevant skills or tags to make your achievement more discoverable
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Submit for Validation
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href="/student/dashboard">Cancel</Link>
              </Button>
            </div>
          </form>
        </Card>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-200">
            <span className="font-medium">Note:</span> Your achievement will be reviewed by faculty members. Make sure
            to provide accurate information and supporting documents for faster validation.
          </p>
        </div>
      </div>
    </div>
  )
}
