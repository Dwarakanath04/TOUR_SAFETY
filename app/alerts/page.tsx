"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Bell, AlertTriangle, MapPin, Clock, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function AlertsPage() {
  const [notifications, setNotifications] = useState({
    scamAlerts: true,
    emergencyAlerts: true,
    priceAlerts: false,
    communityUpdates: true,
  })

  const [recentAlerts, setRecentAlerts] = useState([
    {
      id: 1,
      type: "high",
      title: "Taxi Scam Alert",
      location: "Central Train Station, Paris",
      description: "Multiple reports of taxi drivers refusing to use meters and overcharging tourists",
      time: "15 min ago",
      distance: "0.5 km from you",
      read: false,
    },
    {
      id: 2,
      type: "medium",
      title: "Pickpocket Activity",
      location: "Metro Line 1, Paris",
      description: "Increased pickpocket activity reported during rush hours",
      time: "1 hour ago",
      distance: "1.2 km from you",
      read: false,
    },
    {
      id: 3,
      type: "low",
      title: "Restaurant Overcharging",
      location: "Champs-Élysées, Paris",
      description: "Tourist reports being charged extra for table service without notification",
      time: "3 hours ago",
      distance: "2.1 km from you",
      read: false,
    },
    {
      id: 4,
      type: "high",
      title: "Fake Tour Guide Scam",
      location: "Eiffel Tower Area, Paris",
      description: "Unlicensed guides selling overpriced tours with false credentials",
      time: "5 hours ago",
      distance: "1.8 km from you",
      read: false,
    },
  ])

  const markAsRead = (alertId: number) => {
    setRecentAlerts(recentAlerts.map((alert) => (alert.id === alertId ? { ...alert, read: true } : alert)))
  }

  const unreadCount = recentAlerts.filter((alert) => !alert.read).length

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <Bell className="h-8 w-8 text-primary" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Real-Time Scam Alerts</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Stay informed with instant notifications about scams and safety issues near your location
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Alert Settings */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Choose what alerts you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-medium">Scam Alerts</div>
                    <div className="text-xs text-muted-foreground">Fraud & scam notifications</div>
                  </div>
                  <Switch
                    checked={notifications.scamAlerts}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, scamAlerts: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-medium">Emergency Alerts</div>
                    <div className="text-xs text-muted-foreground">Critical safety warnings</div>
                  </div>
                  <Switch
                    checked={notifications.emergencyAlerts}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, emergencyAlerts: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-medium">Price Alerts</div>
                    <div className="text-xs text-muted-foreground">Overcharging reports</div>
                  </div>
                  <Switch
                    checked={notifications.priceAlerts}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, priceAlerts: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-medium">Community Updates</div>
                    <div className="text-xs text-muted-foreground">General safety tips</div>
                  </div>
                  <Switch
                    checked={notifications.communityUpdates}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, communityUpdates: checked })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Alerts</CardTitle>
                  <CardDescription>Latest scam and safety alerts in your area ({unreadCount} unread)</CardDescription>
                </CardHeader>
              </Card>

              {recentAlerts.map((alert) => (
                <Card
                  key={alert.id}
                  className={`border-l-4 ${alert.read ? "opacity-60" : ""}`}
                  style={{
                    borderLeftColor:
                      alert.type === "high"
                        ? "rgb(239, 68, 68)"
                        : alert.type === "medium"
                          ? "rgb(245, 158, 11)"
                          : "rgb(34, 197, 94)",
                  }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <AlertTriangle
                          className={`h-5 w-5 mt-0.5 ${
                            alert.type === "high"
                              ? "text-destructive"
                              : alert.type === "medium"
                                ? "text-yellow-500"
                                : "text-green-500"
                          }`}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CardTitle className="text-lg">{alert.title}</CardTitle>
                            <Badge variant={alert.type === "high" ? "destructive" : "secondary"}>
                              {alert.type === "high"
                                ? "High Risk"
                                : alert.type === "medium"
                                  ? "Medium Risk"
                                  : "Low Risk"}
                            </Badge>
                            {!alert.read && (
                              <Badge variant="default" className="ml-auto">
                                New
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {alert.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {alert.time}
                            </span>
                          </div>
                          <CardDescription className="mb-3">{alert.description}</CardDescription>
                          <Badge variant="outline" className="text-xs">
                            {alert.distance}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm" onClick={() => markAsRead(alert.id)} disabled={alert.read}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {alert.read ? "Read" : "Mark as Read"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Info Card */}
          <Card className="mt-6 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                How Alerts Work
              </CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Real-Time Updates</h4>
                <p className="text-sm text-muted-foreground">
                  Get instant notifications when incidents are reported near your location
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Location-Based</h4>
                <p className="text-sm text-muted-foreground">
                  Alerts are filtered by proximity to keep you informed about nearby risks
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Community Verified</h4>
                <p className="text-sm text-muted-foreground">
                  All alerts are validated by multiple community reports for accuracy
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
