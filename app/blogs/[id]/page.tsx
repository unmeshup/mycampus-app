"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Clock, Heart, MessageSquare, Share2, Bookmark, ThumbsUp } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Mock blog post data
const blogPost = {
  id: 1,
  title: "The Future of AI in Healthcare: Insights from Industry",
  content: `
    <p>Artificial Intelligence is transforming healthcare at an unprecedented pace. As someone who has worked at the intersection of AI and healthcare for the past five years, I've witnessed firsthand how these technologies are revolutionizing patient care, diagnostics, and treatment planning.</p>
    
    <h2>The Current Landscape</h2>
    <p>Today's healthcare AI applications range from simple decision support systems to complex deep learning models that can detect diseases with superhuman accuracy. Medical imaging, in particular, has seen remarkable progress. Neural networks can now identify early signs of diseases like cancer, often catching issues that might be missed by human radiologists.</p>
    
    <h2>Real-World Applications</h2>
    <p>During my time at Google Health, I worked on projects that used AI to predict patient deterioration in hospitals. These systems analyze thousands of data points - vital signs, lab results, medication history - to alert doctors when a patient's condition might worsen. The impact has been significant: earlier interventions, better outcomes, and lives saved.</p>
    
    <h2>Challenges and Considerations</h2>
    <p>However, it's not all smooth sailing. Healthcare AI faces unique challenges:</p>
    <ul>
      <li>Data privacy and security concerns</li>
      <li>The need for explainable AI in medical decision-making</li>
      <li>Regulatory hurdles and approval processes</li>
      <li>Integration with existing hospital systems</li>
    </ul>
    
    <h2>Advice for Students</h2>
    <p>For students interested in healthcare AI, my advice is to build a strong foundation in both machine learning and healthcare domain knowledge. Take courses in medical informatics, understand clinical workflows, and if possible, shadow healthcare professionals to see their challenges firsthand.</p>
    
    <p>The future of healthcare is undoubtedly intertwined with AI, and there's never been a better time to get involved in this field. The work is challenging but incredibly rewarding - you're not just building software, you're potentially saving lives.</p>
  `,
  author: "Dr. Michael Chen",
  authorRole: "Alumni - Machine Learning Engineer at Google",
  authorBio:
    "PhD in Computer Science, specializing in Healthcare AI. Currently leading ML initiatives at Google Health.",
  category: "Technology",
  publishedDate: "2024-12-10",
  readTime: "8 min",
  likes: 142,
  comments: 23,
  tags: ["AI", "Healthcare", "Machine Learning", "Career Insights"],
}

const comments = [
  {
    id: 1,
    author: "Jane Smith",
    role: "Student",
    content:
      "This is incredibly insightful! I'm currently working on my thesis in medical AI. Would love to connect and learn more about your experience.",
    date: "2024-12-11",
    likes: 12,
  },
  {
    id: 2,
    author: "Prof. David Wilson",
    role: "Faculty",
    content:
      "Excellent overview of the field. I'll be sharing this with my Healthcare Informatics class. The practical challenges you mention are especially valuable for students to understand.",
    date: "2024-12-11",
    likes: 8,
  },
]

export default function BlogPostPage() {
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)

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

        {/* Article Header */}
        <article>
          <div className="mb-6">
            <Badge variant="outline" className="mb-4">
              {blogPost.category}
            </Badge>
            <h1 className="text-4xl font-bold mb-4 text-balance">{blogPost.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {blogPost.readTime} read
              </span>
              <span>{blogPost.publishedDate}</span>
              <span className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                {blogPost.likes} likes
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" />
                {blogPost.comments} comments
              </span>
            </div>

            {/* Author Info */}
            <Card className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {blogPost.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{blogPost.author}</p>
                    <p className="text-sm text-muted-foreground">{blogPost.authorRole}</p>
                    <p className="text-sm text-muted-foreground mt-1">{blogPost.authorBio}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>
            </Card>
          </div>

          {/* Article Actions */}
          <div className="flex items-center gap-2 mb-8">
            <Button
              variant={liked ? "default" : "outline"}
              size="sm"
              onClick={() => setLiked(!liked)}
              className={liked ? "bg-red-500 hover:bg-red-600" : ""}
            >
              <Heart className="h-4 w-4 mr-2" fill={liked ? "currentColor" : "none"} />
              {liked ? "Liked" : "Like"}
            </Button>
            <Button variant={bookmarked ? "default" : "outline"} size="sm" onClick={() => setBookmarked(!bookmarked)}>
              <Bookmark className="h-4 w-4 mr-2" fill={bookmarked ? "currentColor" : "none"} />
              {bookmarked ? "Saved" : "Save"}
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>

          {/* Article Content */}
          <Card className="p-8 mb-8">
            <div
              className="prose prose-gray dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
              style={{
                fontSize: "1.0625rem",
                lineHeight: "1.75",
              }}
            />
          </Card>

          {/* Tags */}
          <div className="mb-8">
            <h3 className="font-semibold mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {blogPost.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Comments Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Comments ({comments.length})</h2>

            {/* Add Comment */}
            <Card className="p-4 mb-6">
              <Textarea placeholder="Share your thoughts..." rows={4} className="mb-3" />
              <div className="flex justify-end">
                <Button>Post Comment</Button>
              </div>
            </Card>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <Card key={comment.id} className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        {comment.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm">{comment.author}</p>
                        <Badge variant="outline" className="text-xs">
                          {comment.role}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{comment.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{comment.content}</p>
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {comment.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
