"use client"

import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Filter, Plus, Clock, MessageSquare, Heart, TrendingUp } from "lucide-react"
import Link from "next/link"

// Mock blog data
const blogs = [
  {
    id: 1,
    title: "The Future of AI in Healthcare: Insights from Industry",
    excerpt:
      "Exploring how artificial intelligence is revolutionizing medical diagnostics and patient care. Learn about the latest trends and real-world applications from my experience at leading tech companies.",
    author: "Dr. Michael Chen",
    authorRole: "Alumni - Machine Learning Engineer at Google",
    category: "Technology",
    publishedDate: "2024-12-10",
    readTime: "8 min",
    likes: 142,
    comments: 23,
    trending: true,
  },
  {
    id: 2,
    title: "Career Guidance: Transitioning from Academia to Industry",
    excerpt:
      "A comprehensive guide for students looking to make the leap from university to the corporate world. Tips on resume building, interview preparation, and networking strategies.",
    author: "Sarah Williams",
    authorRole: "Alumni - Senior Product Manager at Microsoft",
    category: "Career",
    publishedDate: "2024-12-08",
    readTime: "12 min",
    likes: 98,
    comments: 31,
    trending: true,
  },
  {
    id: 3,
    title: "Research Methods in Computer Science: A Practical Approach",
    excerpt:
      "Understanding the fundamentals of research methodology and how to conduct meaningful experiments. Essential reading for students starting their research journey.",
    author: "Dr. Sarah Johnson",
    authorRole: "Faculty - Computer Science Department",
    category: "Research",
    publishedDate: "2024-12-05",
    readTime: "15 min",
    likes: 76,
    comments: 18,
    trending: false,
  },
  {
    id: 4,
    title: "Building Scalable Systems: Lessons from Production",
    excerpt:
      "Real-world experiences and best practices for designing and maintaining large-scale distributed systems. Learn from mistakes and successes in production environments.",
    author: "James Rodriguez",
    authorRole: "Alumni - Staff Engineer at Amazon",
    category: "Technology",
    publishedDate: "2024-12-03",
    readTime: "10 min",
    likes: 124,
    comments: 29,
    trending: false,
  },
  {
    id: 5,
    title: "Networking Tips for Introverted Students",
    excerpt:
      "Practical strategies for building professional connections when you're not naturally outgoing. How to leverage your strengths and create meaningful relationships.",
    author: "Emily Davis",
    authorRole: "Alumni - UX Designer at Airbnb",
    category: "Career",
    publishedDate: "2024-11-28",
    readTime: "6 min",
    likes: 156,
    comments: 42,
    trending: false,
  },
  {
    id: 6,
    title: "Machine Learning Pipeline Design: From Prototype to Production",
    excerpt:
      "Step-by-step guide to taking your ML models from Jupyter notebooks to production-ready systems. Includes code examples and architectural patterns.",
    author: "Dr. Michael Chen",
    authorRole: "Alumni - Machine Learning Engineer at Google",
    category: "Technology",
    publishedDate: "2024-11-25",
    readTime: "18 min",
    likes: 189,
    comments: 37,
    trending: false,
  },
]

const categories = ["All", "Technology", "Career", "Research", "Industry Insights", "Student Life"]

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <AppHeader userRole="alumni" userName="Dr. Michael Chen" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Knowledge Hub</h1>
            <p className="text-muted-foreground">Insights, guidance, and research from faculty and alumni</p>
          </div>
          <Button asChild>
            <Link href="/blogs/new">
              <Plus className="h-4 w-4 mr-2" />
              Write Article
            </Link>
          </Button>
        </div>

        {/* Trending Topics Banner */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">Trending This Week</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
              AI in Healthcare
            </Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
              Career Transitions
            </Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
              Research Methods
            </Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
              System Design
            </Badge>
          </div>
        </Card>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Categories */}
          <aside className="lg:col-span-1">
            <Card className="p-4 sticky top-20">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filter */}
            <Card className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search articles..." className="pl-10" />
                </div>
                <Button variant="outline" className="sm:w-auto bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </Card>

            {/* Blog Posts */}
            <div className="space-y-6">
              {blogs.map((blog) => (
                <Card key={blog.id} className="p-6 hover:shadow-lg transition-shadow">
                  <Link href={`/blogs/${blog.id}`}>
                    <div className="flex items-start gap-4 mb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {blog.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{blog.author}</p>
                        <p className="text-xs text-muted-foreground">{blog.authorRole}</p>
                      </div>
                      {blog.trending && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>

                    <div className="mb-3">
                      <h2 className="text-xl font-bold mb-2 hover:text-primary transition-colors text-balance">
                        {blog.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed text-pretty">{blog.excerpt}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <Badge variant="outline">{blog.category}</Badge>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {blog.readTime}
                      </span>
                      <span>{blog.publishedDate}</span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {blog.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        {blog.comments}
                      </span>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline">Load More Articles</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
