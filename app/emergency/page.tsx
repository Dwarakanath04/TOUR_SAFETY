"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Phone, MapPin, Shield, User, Clock, Navigation2 } from "lucide-react"
import { useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const emergencyContacts = [
  { country: "United States", police: "911", ambulance: "911", fire: "911" },
  { country: "United Kingdom", police: "999", ambulance: "999", fire: "999" },
  { country: "France", police: "17", ambulance: "15", fire: "18" },
  { country: "Germany", police: "110", ambulance: "112", fire: "112" },
  { country: "Japan", police: "110", ambulance: "119", fire: "119" },
  { country: "Australia", police: "000", ambulance: "000", fire: "000" },
  { country: "India", police: "100", ambulance: "102", fire: "101" },
  { country: "Brazil", police: "190", ambulance: "192", fire: "193" },
]

const dummyEmergencyContacts = [
  { name: "Emergency Contact 1", phone: "+1-555-0101" },
  { name: "Emergency Contact 2", phone: "+1-555-0102" },
  { name: "Emergency Contact 3", phone: "+1-555-0103" },
]

export default function EmergencyPage() {
  const [sosActivated, setSosActivated] = useState(false)
  const [locationShared, setLocationShared] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<string | null>(null)
  const [shareableLink, setShareableLink] = useState<string | null>(null)

  const handleSOSPress = () => {
    setSosActivated(true)
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationShared(true)
          const lat = position.coords.latitude.toFixed(4)
          const lng = position.coords.longitude.toFixed(4)
          setCurrentLocation(`${lat}, ${lng}`)
          setShareableLink(`https://www.google.com/maps?q=${lat},${lng}`)
        },
        () => {
          setLocationShared(true)
          setCurrentLocation("Location unavailable")
          setShareableLink(null)
        },
      )
    } else {
      setLocationShared(true)
      setCurrentLocation("Geolocation not supported")
      setShareableLink(null)
    }
  }

  const handleShareLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4)
          const lng = position.coords.longitude.toFixed(4)
          const link = `https://www.google.com/maps?q=${lat},${lng}`

          navigator.clipboard.writeText(link)
          alert(`Location link copied to clipboard!\n${link}`)
        },
        () => {
          alert("Unable to access location. Please enable location services.")
        },
      )
    } else {
      alert("Geolocation is not supported by your browser.")
    }
  }

  const handleCancelSOS = () => {
    setSosActivated(false)
    setLocationShared(false)
    setCurrentLocation(null)
    setShareableLink(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-destructive">Emergency SOS</h1>
          <p className="text-muted-foreground">Quick access to emergency services and safety features</p>
        </div>

        {sosActivated && (
          <Alert className="mb-6 border-destructive bg-destructive/10">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <AlertTitle className="text-destructive">Emergency Alert Activated</AlertTitle>
            <AlertDescription>
              Your emergency contacts have been notified: {dummyEmergencyContacts.map((c) => c.name).join(", ")}.
              Emergency services can be reached below.
              {locationShared && currentLocation && (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">Location: {currentLocation}</span>
                  </div>
                  {shareableLink && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText(shareableLink)
                        alert("Location link copied to clipboard!")
                      }}
                      className="bg-transparent"
                    >
                      Copy Location Link
                    </Button>
                  )}
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-2xl">Emergency SOS Button</CardTitle>
                <CardDescription>Press and hold to activate emergency alert</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center py-8">
                  {!sosActivated ? (
                    <button
                      onClick={handleSOSPress}
                      className="w-48 h-48 rounded-full bg-destructive hover:bg-destructive/90 text-destructive-foreground flex flex-col items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-lg"
                    >
                      <AlertCircle className="h-16 w-16 mb-2" />
                      <span className="text-2xl font-bold">SOS</span>
                      <span className="text-sm mt-1">Tap to activate</span>
                    </button>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="w-48 h-48 rounded-full bg-destructive/20 border-4 border-destructive flex flex-col items-center justify-center animate-pulse">
                        <AlertCircle className="h-16 w-16 mb-2 text-destructive" />
                        <span className="text-2xl font-bold text-destructive">ACTIVE</span>
                        <span className="text-sm mt-1 text-destructive">Alert sent</span>
                      </div>
                      <Button onClick={handleCancelSOS} variant="outline" className="mt-6 bg-transparent">
                        Cancel Alert
                      </Button>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 mt-4">
                  <h4 className="font-semibold mb-3">What happens when you activate SOS:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Shield className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                      <span>Your emergency contacts receive an immediate notification with your location</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                      <span>Your real-time location is shared and continuously updated</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Phone className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                      <span>Quick access to local emergency service numbers is provided</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Local Emergency Numbers</CardTitle>
                <CardDescription>Emergency service contact numbers by country</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyContacts.map((contact) => (
                    <div key={contact.country} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <h4 className="font-semibold mb-3">{contact.country}</h4>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Police</p>
                          <a href={`tel:${contact.police}`} className="flex items-center gap-2 text-primary font-bold">
                            <Phone className="h-4 w-4" />
                            {contact.police}
                          </a>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Ambulance</p>
                          <a
                            href={`tel:${contact.ambulance}`}
                            className="flex items-center gap-2 text-primary font-bold"
                          >
                            <Phone className="h-4 w-4" />
                            {contact.ambulance}
                          </a>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Fire</p>
                          <a href={`tel:${contact.fire}`} className="flex items-center gap-2 text-primary font-bold">
                            <Phone className="h-4 w-4" />
                            {contact.fire}
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Emergency Contacts</CardTitle>
                <CardDescription>Your saved emergency contacts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {dummyEmergencyContacts.map((contact, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.phone}</p>
                    </div>
                    <a href={`tel:${contact.phone}`}>
                      <Button size="sm" variant="outline">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <User className="h-4 w-4 mr-2" />
                  Manage Emergency Contacts
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" onClick={handleShareLocation}>
                  <Navigation2 className="h-4 w-4 mr-2" />
                  Share My Location
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Clock className="h-4 w-4 mr-2" />
                  View Alert History
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Safety Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      1
                    </Badge>
                    <span>Keep your phone charged when traveling</span>
                  </li>
                  <li className="flex gap-2">
                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      2
                    </Badge>
                    <span>Save local emergency numbers before you travel</span>
                  </li>
                  <li className="flex gap-2">
                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      3
                    </Badge>
                    <span>Share your itinerary with trusted contacts</span>
                  </li>
                  <li className="flex gap-2">
                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      4
                    </Badge>
                    <span>Enable location services for emergency situations</span>
                  </li>
                  <li className="flex gap-2">
                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      5
                    </Badge>
                    <span>Know the address of your accommodation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Embassy Contacts</CardTitle>
                <CardDescription>Find your embassy or consulate</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  Search Embassies
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Contact your embassy if you lose your passport, face legal issues, or need consular assistance.
                </p>
              </CardContent>
            </Card>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Important</AlertTitle>
              <AlertDescription className="text-xs">
                This app is a supplementary tool. Always call local emergency services directly in life-threatening
                situations.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </div>
  )
}
