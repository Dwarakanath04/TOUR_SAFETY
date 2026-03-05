"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, NavigationIcon, AlertTriangle, Star, TrendingUp, Shield } from "lucide-react"
import { useState } from "react"

export default function LocationServicesPage() {
  const [locationEnabled, setLocationEnabled] = useState(false)

  const nearbyWarnings = [
    {
      type: "warning",
      title: "High Pickpocket Activity",
      distance: "0.3 km",
      severity: "high",
    },
    {
      type: "info",
      title: "Tourist-Friendly Area",
      distance: "0.5 km",
      severity: "low",
    },
    {
      type: "warning",
      title: "Taxi Scam Reports",
      distance: "0.8 km",
      severity: "medium",
    },
  ]

  const recommendations = [
    {
      name: "Le Comptoir du Relais",
      type: "Restaurant",
      rating: 4.6,
      distance: "0.4 km",
      verified: true,
      description: "Authentic French cuisine, fair prices, tourist-friendly",
    },
    {
      name: "Musée d'Orsay",
      type: "Museum",
      rating: 4.8,
      distance: "1.2 km",
      verified: true,
      description: "World-class art museum, book tickets online to avoid queues",
    },
    {
      name: "Seine River Cruise",
      type: "Activity",
      rating: 4.5,
      distance: "0.9 km",
      verified: true,
      description: "Scenic boat tour, verified operator with fair pricing",
    },
  ]

  const handleEnableLocation = () => {
    setLocationEnabled(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">Location-Based Services</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Get personalized recommendations and real-time warnings based on your current location
            </p>
          </div>

          {!locationEnabled ? (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Enable Location Services</CardTitle>
                <CardDescription>
                  Allow location access to receive personalized safety alerts and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={handleEnableLocation} size="lg">
                  <NavigationIcon className="h-4 w-4 mr-2" />
                  Enable Location
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Current Location */}
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        Your Current Location
                      </CardTitle>
                      <CardDescription className="mt-2">6th Arrondissement, Paris, France</CardDescription>
                    </div>
                    <Badge variant="secondary" className="gap-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                      Active
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="h-12 w-12 mx-auto mb-2" />
                      <p>Interactive map with your location</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Nearby Warnings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      Nearby Warnings
                    </CardTitle>
                    <CardDescription>Safety alerts in your area</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {nearbyWarnings.map((warning, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border-l-4 ${
                          warning.severity === "high"
                            ? "border-destructive bg-destructive/5"
                            : warning.severity === "medium"
                              ? "border-yellow-500 bg-yellow-500/5"
                              : "border-green-500 bg-green-500/5"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold">{warning.title}</h4>
                          <Badge
                            variant={warning.severity === "high" ? "destructive" : "secondary"}
                            className="text-xs"
                          >
                            {warning.distance}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {warning.severity === "high"
                            ? "Exercise extreme caution in this area"
                            : warning.severity === "medium"
                              ? "Stay alert and aware of your surroundings"
                              : "Safe area with verified tourist services"}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Nearby Recommendations
                    </CardTitle>
                    <CardDescription>Verified and safe places to visit</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recommendations.map((rec, index) => (
                      <div key={index} className="p-4 rounded-lg bg-muted">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">{rec.name}</h4>
                              {rec.verified && (
                                <Badge variant="secondary" className="gap-1 text-xs">
                                  <Shield className="h-3 w-3" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                              <span>{rec.type}</span>
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                {rec.rating}
                              </span>
                              <span>{rec.distance}</span>
                            </div>
                            <p className="text-sm">{rec.description}</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                          Get Directions
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Safety Score */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Current Area Safety Score</CardTitle>
                  <CardDescription>Based on recent reports and community feedback</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-green-500">8.5</div>
                      <div className="text-sm text-muted-foreground mt-1">out of 10</div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Tourist Safety</span>
                          <span className="font-semibold">9/10</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-green-500" style={{ width: "90%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Scam Risk</span>
                          <span className="font-semibold">3/10</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-500" style={{ width: "30%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Price Fairness</span>
                          <span className="font-semibold">7/10</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-green-500" style={{ width: "70%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
