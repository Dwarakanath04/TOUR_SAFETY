"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, AlertTriangle, Search, Navigation2, Trash2 } from "lucide-react"
import { useState, useEffect } from "react"
import dynamic from "next/dynamic"

const RealMap = dynamic(() => import("@/components/real-map").then((mod) => ({ default: mod.RealMap })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center bg-muted rounded-lg">
      <p className="text-muted-foreground">Loading map...</p>
    </div>
  ),
})

interface ScamReport {
  id: number
  location: string
  city: string
  country: string
  scam_type: string
  severity: string
  description: string
  report_count: number
  latitude?: number
  longitude?: number
  created_at: string
  user_id?: number
  user_name?: string // Added user_name field to display reporter
}

export default function ScamMapPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSeverity, setSelectedSeverity] = useState<string | null>(null)
  const [scamReports, setScamReports] = useState<ScamReport[]>([])
  const [selectedReport, setSelectedReport] = useState<ScamReport | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [showReportDialog, setShowReportDialog] = useState(false)
  const [clickedLocation, setClickedLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [currentUserId, setCurrentUserId] = useState<number | null>(null)
  const [newReport, setNewReport] = useState({
    location: "",
    type: "",
    description: "",
    severity: "medium",
  })
  const [isLoading, setIsLoading] = useState(false)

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
        console.error("Error fetching current user:", error)
      }
    }

    fetchCurrentUser()
  }, [])

  useEffect(() => {
    fetchScamReports()
  }, [selectedSeverity])

  const fetchScamReports = async () => {
    try {
      setIsLoading(true)
      const url = selectedSeverity ? `/api/scam-reports?severity=${selectedSeverity}` : "/api/scam-reports"

      const response = await fetch(url)
      const data = await response.json()

      if (data.reports) {
        setScamReports(data.reports)
        if (data.reports.length > 0 && !selectedReport) {
          setSelectedReport(data.reports[0])
        }
      }
    } catch (error) {
      console.error("Error fetching scam reports:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMyLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLoc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }
          setUserLocation(newLoc)
        },
        () => {
          alert("Unable to access location. Please enable location services.")
        },
      )
    }
  }

  const handleMapClick = (lat: number, lng: number) => {
    setClickedLocation({ lat, lng })
    setShowReportDialog(true)
  }

  const handleSubmitReport = async () => {
    if (!newReport.location || !newReport.type || !newReport.description) {
      alert("Please fill in all fields")
      return
    }

    try {
      const locationParts = newReport.location.split(",").map((s) => s.trim())
      const city = locationParts[0] || "Unknown"
      const country = locationParts[1] || "Unknown"

      const reportLat = clickedLocation?.lat || userLocation?.lat || 40.7128
      const reportLng = clickedLocation?.lng || userLocation?.lng || -74.006

      const response = await fetch("/api/scam-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: newReport.location,
          city,
          country,
          scam_type: newReport.type,
          severity: newReport.severity,
          description: newReport.description,
          latitude: reportLat,
          longitude: reportLng,
        }),
      })

      if (response.ok) {
        alert("Thank you for your report! It has been added to the map.")
        setNewReport({ location: "", type: "", description: "", severity: "medium" })
        setShowReportDialog(false)
        setClickedLocation(null)
        fetchScamReports()
      } else {
        alert("Failed to submit report. Please try again.")
      }
    } catch (error) {
      console.error("Error submitting report:", error)
      alert("An error occurred. Please try again.")
    }
  }

  const handleDeleteReport = async (reportId: number) => {
    if (!confirm("Are you sure you want to delete this report?")) {
      return
    }

    try {
      const response = await fetch(`/api/scam-reports/${reportId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setScamReports((prevReports) => prevReports.filter((report) => report.id !== reportId))
        if (selectedReport?.id === reportId) {
          setSelectedReport(null)
        }
        alert("Report deleted successfully")
      } else {
        const data = await response.json()
        alert(data.error || "Failed to delete report")
      }
    } catch (error) {
      console.error("Error deleting report:", error)
      alert("Failed to delete report")
    }
  }

  const filteredReports = scamReports.filter((report) => {
    const matchesSearch =
      report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.scam_type.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSeverity = !selectedSeverity || report.severity === selectedSeverity
    return matchesSearch && matchesSeverity
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  const mapMarkers = filteredReports.map((report) => ({
    id: report.id,
    lat: report.latitude || 0,
    lng: report.longitude || 0,
    title: report.scam_type,
    description: report.location,
    severity: report.severity,
    reportCount: report.report_count,
  }))

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Scam Area Map</h1>
          <p className="text-muted-foreground">View reported scams and danger zones from travelers worldwide</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Interactive Map</CardTitle>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleMyLocation}>
                      <Navigation2 className="h-4 w-4 mr-2" />
                      My Location
                    </Button>
                    <Button size="sm" onClick={() => setShowReportDialog(true)}>
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Report Scam
                    </Button>
                  </div>
                </div>
                <CardDescription>Click anywhere on the map to report a scam at that location</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[500px]">
                  <RealMap
                    markers={mapMarkers}
                    center={userLocation || { lat: 20, lng: 0 }}
                    zoom={userLocation ? 12 : 2}
                    onMapClick={handleMapClick}
                    userLocation={userLocation}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Search & Filter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search location or scam type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Severity Level</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={selectedSeverity === null ? "default" : "outline"}
                      onClick={() => setSelectedSeverity(null)}
                    >
                      All
                    </Button>
                    <Button
                      size="sm"
                      variant={selectedSeverity === "high" ? "destructive" : "outline"}
                      onClick={() => setSelectedSeverity("high")}
                    >
                      High
                    </Button>
                    <Button
                      size="sm"
                      variant={selectedSeverity === "medium" ? "default" : "outline"}
                      onClick={() => setSelectedSeverity("medium")}
                    >
                      Medium
                    </Button>
                    <Button
                      size="sm"
                      variant={selectedSeverity === "low" ? "secondary" : "outline"}
                      onClick={() => setSelectedSeverity("low")}
                    >
                      Low
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {selectedReport && (
              <Card className="border-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{selectedReport.scam_type}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {selectedReport.location}
                      </CardDescription>
                      {selectedReport.user_name && (
                        <CardDescription className="text-xs mt-1">
                          Reported by {selectedReport.user_name}
                        </CardDescription>
                      )}
                    </div>
                    <Badge variant={getSeverityColor(selectedReport.severity)}>{selectedReport.severity}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{selectedReport.description}</p>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Reports:</span>
                    <span className="font-medium">{selectedReport.report_count} incidents</span>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Report Issue
                    </Button>
                    <Button size="sm" className="flex-1">
                      View Details
                    </Button>
                    {currentUserId === selectedReport.user_id && (
                      <Button size="sm" variant="destructive" onClick={() => handleDeleteReport(selectedReport.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Report Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Reports</span>
                  <span className="font-medium">{scamReports.reduce((acc, r) => acc + r.report_count, 0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">High Severity</span>
                  <span className="font-medium text-destructive">
                    {scamReports.filter((r) => r.severity === "high").length}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Active Locations</span>
                  <span className="font-medium">{scamReports.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Recent Reports ({filteredReports.length})</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReports.map((report) => (
              <Card
                key={report.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedReport(report)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base">{report.scam_type}</CardTitle>
                      <CardDescription className="text-sm flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        {report.location}
                      </CardDescription>
                      {report.user_name && (
                        <CardDescription className="text-xs mt-0.5">by {report.user_name}</CardDescription>
                      )}
                    </div>
                    <Badge variant={getSeverityColor(report.severity)} className="ml-2">
                      {report.severity}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{report.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-muted-foreground">{report.report_count} reports</span>
                    {currentUserId === report.user_id && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive/80 h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteReport(report.id)
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {showReportDialog && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={() => setShowReportDialog(false)} />
          <Card className="w-full max-w-md relative z-10">
            <CardHeader>
              <CardTitle>Report a Scam</CardTitle>
              <CardDescription>
                {clickedLocation
                  ? `Reporting at: ${clickedLocation.lat.toFixed(4)}, ${clickedLocation.lng.toFixed(4)}`
                  : "Help keep other travelers safe by reporting scams and fraud"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input
                  placeholder="e.g., Times Square, New York"
                  value={newReport.location}
                  onChange={(e) => setNewReport({ ...newReport, location: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Scam Type</label>
                <Input
                  placeholder="e.g., Overpriced Taxi, Fake Tickets"
                  value={newReport.type}
                  onChange={(e) => setNewReport({ ...newReport, type: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <textarea
                  className="w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background text-sm"
                  placeholder="Describe what happened..."
                  value={newReport.description}
                  onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Severity</label>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={newReport.severity === "low" ? "secondary" : "outline"}
                    onClick={() => setNewReport({ ...newReport, severity: "low" })}
                  >
                    Low
                  </Button>
                  <Button
                    size="sm"
                    variant={newReport.severity === "medium" ? "default" : "outline"}
                    onClick={() => setNewReport({ ...newReport, severity: "medium" })}
                  >
                    Medium
                  </Button>
                  <Button
                    size="sm"
                    variant={newReport.severity === "high" ? "destructive" : "outline"}
                    onClick={() => setNewReport({ ...newReport, severity: "high" })}
                  >
                    High
                  </Button>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    setShowReportDialog(false)
                    setClickedLocation(null)
                  }}
                >
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleSubmitReport}>
                  Submit Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
