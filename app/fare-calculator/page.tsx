"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, MapPin, Navigation2, TrendingUp, Clock, Car } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

const cityRates = {
  "New York": { base: 3.0, perKm: 2.5, perMin: 0.5, currency: "USD" },
  London: { base: 3.5, perKm: 2.2, perMin: 0.4, currency: "GBP" },
  Paris: { base: 4.0, perKm: 1.8, perMin: 0.3, currency: "EUR" },
  Tokyo: { base: 5.0, perKm: 3.0, perMin: 0.6, currency: "JPY" },
  Sydney: { base: 3.8, perKm: 2.3, perMin: 0.45, currency: "AUD" },
  Dubai: { base: 3.0, perKm: 1.5, perMin: 0.3, currency: "AED" },
  "San Francisco": { base: 3.5, perKm: 2.8, perMin: 0.55, currency: "USD" },
  Singapore: { base: 3.2, perKm: 2.0, perMin: 0.4, currency: "SGD" },
}

export default function FareCalculatorPage() {
  const [selectedCity, setSelectedCity] = useState<string>("")
  const [distance, setDistance] = useState<string>("")
  const [duration, setDuration] = useState<string>("")
  const [calculatedFare, setCalculatedFare] = useState<number | null>(null)
  const [fareBreakdown, setFareBreakdown] = useState<{
    base: number
    distance: number
    time: number
    total: number
    currency: string
  } | null>(null)

  const handleCalculate = () => {
    if (!selectedCity || !distance || !duration) return

    const rates = cityRates[selectedCity as keyof typeof cityRates]
    const distanceNum = Number.parseFloat(distance)
    const durationNum = Number.parseFloat(duration)

    const baseFare = rates.base
    const distanceFare = distanceNum * rates.perKm
    const timeFare = durationNum * rates.perMin
    const total = baseFare + distanceFare + timeFare

    setCalculatedFare(total)
    setFareBreakdown({
      base: baseFare,
      distance: distanceFare,
      time: timeFare,
      total: total,
      currency: rates.currency,
    })
  }

  const handleReset = () => {
    setSelectedCity("")
    setDistance("")
    setDuration("")
    setCalculatedFare(null)
    setFareBreakdown(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Cab Fare Calculator</h1>
          <p className="text-muted-foreground">Estimate taxi fares and avoid overcharging</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calculator Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Calculate Your Fare</CardTitle>
                <CardDescription>Enter your trip details to get an estimated fare</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger id="city">
                      <SelectValue placeholder="Select your city" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(cityRates).map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="distance">Distance (km)</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="distance"
                        type="number"
                        placeholder="0.0"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        className="pl-10"
                        min="0"
                        step="0.1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="duration"
                        type="number"
                        placeholder="0"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="pl-10"
                        min="0"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handleCalculate}
                    className="flex-1"
                    disabled={!selectedCity || !distance || !duration}
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Calculate Fare
                  </Button>
                  <Button onClick={handleReset} variant="outline" className="bg-transparent">
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {fareBreakdown && (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Estimated Fare</span>
                    <Badge variant="secondary" className="text-lg">
                      {fareBreakdown.currency} {fareBreakdown.total.toFixed(2)}
                    </Badge>
                  </CardTitle>
                  <CardDescription>Breakdown of your estimated taxi fare</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2">
                        <Car className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Base Fare</span>
                      </div>
                      <span className="font-medium">
                        {fareBreakdown.currency} {fareBreakdown.base.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Distance ({distance} km)</span>
                      </div>
                      <span className="font-medium">
                        {fareBreakdown.currency} {fareBreakdown.distance.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Time ({duration} min)</span>
                      </div>
                      <span className="font-medium">
                        {fareBreakdown.currency} {fareBreakdown.time.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span>Total Estimated Fare</span>
                      <span className="text-primary">
                        {fareBreakdown.currency} {fareBreakdown.total.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      This is an estimate. Actual fares may vary based on traffic, route, and additional charges.
                    </p>
                  </div>

                  <div className="bg-secondary/20 p-4 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2">Fair Price Range</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Minimum</span>
                      <span className="font-medium">
                        {fareBreakdown.currency} {(fareBreakdown.total * 0.85).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm text-muted-foreground">Maximum</span>
                      <span className="font-medium">
                        {fareBreakdown.currency} {(fareBreakdown.total * 1.15).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      If quoted significantly higher, you may be overcharged
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* City Rates Table */}
            <Card>
              <CardHeader>
                <CardTitle>City Fare Rates</CardTitle>
                <CardDescription>Standard taxi rates by city</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2 px-2 text-sm font-medium">City</th>
                        <th className="text-right py-2 px-2 text-sm font-medium">Base Fare</th>
                        <th className="text-right py-2 px-2 text-sm font-medium">Per km</th>
                        <th className="text-right py-2 px-2 text-sm font-medium">Per min</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(cityRates).map(([city, rates]) => (
                        <tr key={city} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-2 text-sm">{city}</td>
                          <td className="text-right py-3 px-2 text-sm">
                            {rates.currency} {rates.base.toFixed(2)}
                          </td>
                          <td className="text-right py-3 px-2 text-sm">
                            {rates.currency} {rates.perKm.toFixed(2)}
                          </td>
                          <td className="text-right py-3 px-2 text-sm">
                            {rates.currency} {rates.perMin.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Fare Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Always agree on the fare before starting the trip</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <DollarSign className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Request the meter to be turned on for transparent pricing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Navigation2 className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Use GPS to verify the route being taken</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Avoid taxis without official markings or licenses</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Common Scams */}
            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">Common Taxi Scams</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li>
                    <h5 className="font-semibold mb-1">Long Route Scam</h5>
                    <p className="text-muted-foreground text-xs">
                      Driver takes unnecessarily long routes to increase fare
                    </p>
                  </li>
                  <li>
                    <h5 className="font-semibold mb-1">Broken Meter</h5>
                    <p className="text-muted-foreground text-xs">
                      Claims meter is broken to charge inflated fixed prices
                    </p>
                  </li>
                  <li>
                    <h5 className="font-semibold mb-1">Change Shortage</h5>
                    <p className="text-muted-foreground text-xs">Claims not to have change for large bills</p>
                  </li>
                  <li>
                    <h5 className="font-semibold mb-1">Airport Surcharge</h5>
                    <p className="text-muted-foreground text-xs">Adds fake airport or luggage fees</p>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Alternative Options */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Alternative Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground mb-3">Consider these alternatives for better pricing:</p>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <Car className="h-4 w-4 mr-2" />
                  Ride-sharing Apps
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  Public Transport
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <Navigation2 className="h-4 w-4 mr-2" />
                  Hotel Shuttle
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
