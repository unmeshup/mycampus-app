"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState("student")

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <Award className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">MyCampus</span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your account to continue</p>
        </div>

        <Card className="p-6">
          <Tabs value={selectedRole} onValueChange={setSelectedRole} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="student">Student</TabsTrigger>
              <TabsTrigger value="faculty">Faculty</TabsTrigger>
              <TabsTrigger value="alumni">Alumni</TabsTrigger>
            </TabsList>

            <TabsContent value="student" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="student-email">Email</Label>
                <Input id="student-email" type="email" placeholder="student@university.co" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="student-password">Password</Label>
                <Input id="student-password" type="password" />
              </div>
              <Button className="w-full" asChild>
                <Link href="/student/dashboard">Sign In as Student</Link>
              </Button>
            </TabsContent>

            <TabsContent value="faculty" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="faculty-email">Email</Label>
                <Input id="faculty-email" type="email" placeholder="professor@university.co" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="faculty-password">Password</Label>
                <Input id="faculty-password" type="password" />
              </div>
              <Button className="w-full" asChild>
                <Link href="/faculty/dashboard">Sign In as Faculty</Link>
              </Button>
            </TabsContent>

            <TabsContent value="alumni" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="alumni-email">Email</Label>
                <Input id="alumni-email" type="email" placeholder="alumni@university.co" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="alumni-password">Password</Label>
                <Input id="alumni-password" type="password" />
              </div>
              <Button className="w-full" asChild>
                <Link href="/blogs">Sign In as Alumni</Link>
              </Button>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              Forgot password?
            </Link>
          </div>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-4">
          Don't have an account?{" "}
          <Link href="#" className="text-primary hover:underline">
            Contact your administrator
          </Link>
        </p>
      </div>
    </div>
  )
}
