"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Users, MapPin, AlertTriangle, ThumbsUp, MessageSquare, Plus, Search, Filter } from "lucide-react"
import { useState, useEffect } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface CommunityReport {
  id: number
  user_id: number // Added user_id to track report ownership
  user_name: string
  location: string
  city: string
  country: string
  category: string
  title: string
  description: string
  likes: number
  comment_count: number
  verified: boolean
  created_at: string
}

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [reports, setReports] = useState<CommunityReport[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitOpen, setIsSubmitOpen] = useState(false)
  const [likedReports, setLikedReports] = useState<Set<number>>(new Set())
  const [currentUserId, setCurrentUserId] = useState<number | null>(null)
  const [showComments, setShowComments] = useState<Set<number>>(new Set())
  const [comments, setComments] = useState<Record<number, any[]>>({})
  const [newComment, setNewComment] = useState<Record<number, string>>({})

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await fetch("/api/auth/me")
        if (response.ok) {
          const data = await response.json()
          if (data.user) {
            setCurrentUserId(data.user.id)
          }
        }
      } catch (error) {
        console.error("[v0] Error fetching current user:", error)
      }
    }

    fetchCurrentUser()
  }, [])

  useEffect(() => {
    fetchCommunityReports()
  }, [selectedCategory])

  const fetchCommunityReports = async () => {
    try {
      setIsLoading(true)
      const url =
        selectedCategory !== "All" ? `/api/community-reports?category=${selectedCategory}` : "/api/community-reports"

      const response = await fetch(url)
      const data = await response.json()

      if (data.reports) {
        setReports(data.reports)
        await fetchLikeStatuses(data.reports)
      }
    } catch (error) {
      console.error("[v0] Error fetching community reports:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchLikeStatuses = async (reports: CommunityReport[]) => {
    try {
      const likeStatuses = await Promise.all(
        reports.map(async (report) => {
          const response = await fetch(`/api/community-reports/${report.id}/like`)
          const data = await response.json()
          return { id: report.id, liked: data.liked }
        }),
      )

      const liked = new Set(likeStatuses.filter((status) => status.liked).map((status) => status.id))
      setLikedReports(liked)
    } catch (error) {
      console.error("[v0] Error fetching like statuses:", error)
    }
  }

  const handleToggleLike = async (reportId: number) => {
    try {
      const response = await fetch(`/api/community-reports/${reportId}/like`, {
        method: "POST",
      })

      if (response.ok) {
        const data = await response.json()

        setLikedReports((prev) => {
          const newSet = new Set(prev)
          if (data.liked) {
            newSet.add(reportId)
          } else {
            newSet.delete(reportId)
          }
          return newSet
        })

        setReports((prevReports) =>
          prevReports.map((report) => (report.id === reportId ? { ...report, likes: data.likes } : report)),
        )
      }
    } catch (error) {
      console.error("[v0] Error toggling like:", error)
    }
  }

  const handleDeleteReport = async (reportId: number) => {
    if (!confirm("Are you sure you want to delete this report?")) {
      return
    }

    try {
      const response = await fetch(`/api/community-reports/${reportId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setReports((prevReports) => prevReports.filter((report) => report.id !== reportId))
      } else {
        const data = await response.json()
        alert(data.error || "Failed to delete report")
      }
    } catch (error) {
      console.error("[v0] Error deleting report:", error)
      alert("Failed to delete report")
    }
  }

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || report.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Scam Alert":
        return "destructive"
      case "Warning":
        return "default"
      case "Safety Tip":
        return "secondary"
      case "Good Experience":
        return "outline"
      default:
        return "secondary"
    }
  }

  const handleSubmitReport = async () => {
    if (!newComment.location || !newComment.category || !newComment.title || !newComment.description) {
      alert("Please fill in all required fields")
      return
    }

    try {
      const locationParts = newComment.location.split(",").map((s) => s.trim())
      const city = locationParts[0] || "Unknown"
      const country = locationParts[1] || "Unknown"

      const response = await fetch("/api/community-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: newComment.location,
          city,
          country,
          category: newComment.category,
          title: newComment.title,
          description: newComment.description,
        }),
      })

      if (response.ok) {
        alert("Your report has been submitted successfully and is now visible to the community!")
        setIsSubmitOpen(false)
        setNewComment({ location: "", category: "", title: "", description: "" })
        fetchCommunityReports()
      } else {
        const error = await response.json()
        alert(error.error || "Failed to submit report. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Error submitting report:", error)
      alert("An error occurred. Please try again.")
    }
  }

  const fetchComments = async (reportId: number) => {
    try {
      const response = await fetch(`/api/community-reports/${reportId}/comments`)
      if (response.ok) {
        const data = await response.json()
        setComments((prev) => ({ ...prev, [reportId]: data }))
      }
    } catch (error) {
      console.error("Error fetching comments:", error)
    }
  }

  const toggleComments = async (reportId: number) => {
    const newShowComments = new Set(showComments)
    if (newShowComments.has(reportId)) {
      newShowComments.delete(reportId)
    } else {
      newShowComments.add(reportId)
      // Fetch comments if not already loaded
      if (!comments[reportId]) {
        await fetchComments(reportId)
      }
    }
    setShowComments(newShowComments)
  }

  const handleAddComment = async (reportId: number) => {
    const commentText = newComment[reportId]?.trim()
    if (!commentText) return

    try {
      const response = await fetch(`/api/community-reports/${reportId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment: commentText }),
      })

      if (response.ok) {
        // Clear input
        setNewComment((prev) => ({ ...prev, [reportId]: "" }))
        // Refresh comments
        await fetchComments(reportId)
        // Update comment count in reports
        setReports(reports.map((r) => (r.id === reportId ? { ...r, comment_count: r.comment_count + 1 } : r)))
      } else {
        alert("Failed to add comment")
      }
    } catch (error) {
      console.error("Error adding comment:", error)
      alert("Failed to add comment")
    }
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 60) return `${diffMins} minutes ago`
    if (diffHours < 24) return `${diffHours} hours ago`
    return `${diffDays} days ago`
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Community Reports</h1>
          <p className="text-muted-foreground">Share experiences and learn from fellow travelers</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Filter Bar */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search reports..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Dialog open={isSubmitOpen} onOpenChange={setIsSubmitOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Submit Report
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Submit a Community Report</DialogTitle>
                        <DialogDescription>Share your experience to help other travelers stay safe</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="report-location">Location</Label>
                          <Input
                            id="report-location"
                            placeholder="City, Country"
                            value={newComment.location}
                            onChange={(e) => setNewComment({ ...newComment, location: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="report-category">Category</Label>
                          <Select
                            value={newComment.category}
                            onValueChange={(value) => setNewComment({ ...newComment, category: value })}
                          >
                            <SelectTrigger id="report-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Scam Alert">Scam Alert</SelectItem>
                              <SelectItem value="Warning">Warning</SelectItem>
                              <SelectItem value="Safety Tip">Safety Tip</SelectItem>
                              <SelectItem value="Good Experience">Good Experience</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="report-title">Title</Label>
                          <Input
                            id="report-title"
                            placeholder="Brief summary of your report"
                            value={newComment.title}
                            onChange={(e) => setNewComment({ ...newComment, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="report-description">Description</Label>
                          <Textarea
                            id="report-description"
                            placeholder="Provide detailed information about your experience"
                            rows={5}
                            value={newComment.description}
                            onChange={(e) => setNewComment({ ...newComment, description: e.target.value })}
                          />
                        </div>
                        <Button
                          onClick={handleSubmitReport}
                          className="w-full"
                          disabled={
                            !newComment.location || !newComment.category || !newComment.title || !newComment.description
                          }
                        >
                          Submit Report
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Category Filter */}
                <div className="flex gap-2 mt-4 flex-wrap">
                  <Button
                    size="sm"
                    variant={selectedCategory === "All" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("All")}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    All
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedCategory === "Scam Alert" ? "destructive" : "outline"}
                    onClick={() => setSelectedCategory("Scam Alert")}
                  >
                    Scam Alert
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedCategory === "Warning" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("Warning")}
                  >
                    Warning
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedCategory === "Safety Tip" ? "secondary" : "outline"}
                    onClick={() => setSelectedCategory("Safety Tip")}
                  >
                    Safety Tip
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedCategory === "Good Experience" ? "outline" : "outline"}
                    onClick={() => setSelectedCategory("Good Experience")}
                  >
                    Good Experience
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Reports Feed */}
            <div className="space-y-4">
              {isLoading ? (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">Loading reports...</CardContent>
                </Card>
              ) : filteredReports.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    No reports found. Be the first to share!
                  </CardContent>
                </Card>
              ) : (
                filteredReports.map((report) => (
                  <Card key={report.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <Avatar>
                            <AvatarFallback>{report.user_name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold">{report.user_name}</span>
                              {report.verified && (
                                <Badge variant="secondary" className="text-xs">
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{report.location}</span>
                              <span>•</span>
                              <span>{getTimeAgo(report.created_at)}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant={getCategoryColor(report.category)}>{report.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h3 className="font-bold text-lg mb-2">{report.title}</h3>
                        <p className="text-muted-foreground">{report.description}</p>
                      </div>
                      <div className="flex items-center gap-4 pt-2 border-t">
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`gap-2 ${
                            likedReports.has(report.id)
                              ? "text-primary hover:text-primary/80"
                              : "text-muted-foreground hover:text-primary"
                          }`}
                          onClick={() => handleToggleLike(report.id)}
                        >
                          <ThumbsUp className={`h-4 w-4 ${likedReports.has(report.id) ? "fill-current" : ""}`} />
                          {report.likes}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 text-muted-foreground"
                          onClick={() => toggleComments(report.id)}
                        >
                          <MessageSquare className="h-4 w-4" />
                          {report.comment_count}
                        </Button>
                        {currentUserId === report.user_id && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-2 text-destructive hover:text-destructive/80 ml-auto"
                            onClick={() => handleDeleteReport(report.id)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 6h18" />
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
                            Delete
                          </Button>
                        )}
                      </div>
                    </CardContent>

                    {showComments.has(report.id) && (
                      <CardFooter className="flex-col gap-4 border-t pt-4">
                        {/* Comment input */}
                        <div className="flex gap-2 w-full">
                          <Input
                            placeholder="Add a comment..."
                            value={newComment[report.id] || ""}
                            onChange={(e) => setNewComment((prev) => ({ ...prev, [report.id]: e.target.value }))}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault()
                                handleAddComment(report.id)
                              }
                            }}
                          />
                          <Button onClick={() => handleAddComment(report.id)}>Post</Button>
                        </div>

                        {/* Comments list */}
                        <div className="flex flex-col gap-3 w-full">
                          {comments[report.id]?.map((comment) => (
                            <div key={comment.id} className="flex gap-3 text-sm">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>{comment.user_name?.charAt(0) || "U"}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{comment.user_name}</span>
                                  <span className="text-xs text-muted-foreground">
                                    {new Date(comment.created_at).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className="text-muted-foreground mt-1">{comment.comment}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardFooter>
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Reports</span>
                  <span className="text-2xl font-bold text-primary">{reports.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Users</span>
                  <span className="text-2xl font-bold text-primary">
                    {new Set(reports.map((r) => r.user_name)).size}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cities Covered</span>
                  <span className="text-2xl font-bold text-primary">{new Set(reports.map((r) => r.city)).size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">This Week</span>
                  <span className="text-2xl font-bold text-secondary">
                    {
                      reports.filter((r) => {
                        const reportDate = new Date(r.created_at)
                        const weekAgo = new Date()
                        weekAgo.setDate(weekAgo.getDate() - 7)
                        return reportDate >= weekAgo
                      }).length
                    }
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Trending Locations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Trending Locations</CardTitle>
                <CardDescription>Most reported areas this week</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive">1</Badge>
                      <span className="text-sm">Paris, France</span>
                    </div>
                    <span className="text-sm text-muted-foreground">89 reports</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="default">2</Badge>
                      <span className="text-sm">Bangkok, Thailand</span>
                    </div>
                    <span className="text-sm text-muted-foreground">67 reports</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">3</Badge>
                      <span className="text-sm">Barcelona, Spain</span>
                    </div>
                    <span className="text-sm text-muted-foreground">54 reports</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">4</Badge>
                      <span className="text-sm">Rome, Italy</span>
                    </div>
                    <span className="text-sm text-muted-foreground">45 reports</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">5</Badge>
                      <span className="text-sm">Istanbul, Turkey</span>
                    </div>
                    <span className="text-sm text-muted-foreground">38 reports</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Reporting Guidelines</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Be specific about location and time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Users className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Respect privacy, don't share personal info</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Include details to help others avoid scams</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ThumbsUp className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Share positive experiences too</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Contributors</CardTitle>
                <CardDescription>This month's most helpful members</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Maria G.", "John D.", "Sarah M."].map((user, idx) => (
                    <li key={user} className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{user.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{user}</div>
                        <div className="text-xs text-muted-foreground">{23 - idx * 4} reports</div>
                      </div>
                      <Badge variant="secondary">{idx + 1}</Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
