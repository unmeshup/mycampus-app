"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Eye } from "lucide-react"
import Link from "next/link"

export default function NewBlogPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="alumni" userName="Dr. Michael Chen" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/blogs">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Articles
          </Link>
        </Button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Write New Article</h1>
            <p className="text-muted-foreground">Share your knowledge and insights with the community</p>
          </div>
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
        </div>

        <Card className="p-6">
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Article Title *</Label>
              <Input id="title" placeholder="e.g., The Future of AI in Healthcare" className="text-lg" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Brief Summary *</Label>
              <Textarea
                id="excerpt"
                placeholder="Write a compelling summary that will appear in the article listing..."
                rows={3}
                required
              />
              <p className="text-xs text-muted-foreground">
                This will be displayed as a preview in the blog feed (150-200 characters recommended)
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="career">Career</SelectItem>
                    <SelectItem value="research">Research</SelectItem>
                    <SelectItem value="industry">Industry Insights</SelectItem>
                    <SelectItem value="student-life">Student Life</SelectItem>
                    <SelectItem value="entrepreneurship">Entrepreneurship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="readTime">Estimated Read Time</Label>
                <Input id="readTime" placeholder="e.g., 8 min" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Article Content *</Label>
              <Textarea
                id="content"
                placeholder="Write your article content here. You can use markdown formatting..."
                rows={20}
                className="font-mono text-sm"
                required
              />
              <p className="text-xs text-muted-foreground">
                Supports markdown formatting: **bold**, *italic*, # headings, - lists, etc.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input id="tags" placeholder="e.g., AI, Healthcare, Machine Learning (comma separated)" />
              <p className="text-xs text-muted-foreground">Add relevant tags to help readers find your article</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverImage">Cover Image URL (Optional)</Label>
              <Input id="coverImage" placeholder="https://example.com/image.jpg" type="url" />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Publish Article
              </Button>
              <Button type="button" variant="outline">
                Save as Draft
              </Button>
              <Button type="button" variant="ghost" asChild>
                <Link href="/blogs">Cancel</Link>
              </Button>
            </div>
          </form>
        </Card>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-200">
            <span className="font-medium">Publishing Guidelines:</span> Ensure your content is original, provides value
            to students and faculty, and maintains a professional tone. Articles are subject to review before
            publication.
          </p>
        </div>
      </div>
    </div>
  )
}
