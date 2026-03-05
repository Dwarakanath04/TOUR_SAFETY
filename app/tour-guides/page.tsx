"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Compass, Star, MapPin, Shield, Search, CheckCircle, Award } from "lucide-react"
import { useState } from "react"

export default function TourGuidesPage() {
  const [selectedCity, setSelectedCity] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [showResults, setShowResults] = useState(false)

  const tourGuides = [
    {
      name: "Marie Dubois",
      rating: 4.9,
      reviews: 234,
      city: "Paris, France",
      languages: ["French", "English", "Spanish"],
      specialties: ["History", "Art", "Food Tours"],
      verified: true,
      price: "$45/hour",
      tours: 500,
      initials: "MD",
      placeType: "Museums & Historical Sites",
    },
    {
      name: "Jean-Pierre Laurent",
      rating: 4.8,
      reviews: 189,
      city: "Paris, France",
      languages: ["French", "English"],
      specialties: ["Architecture", "Churches", "Monuments"],
      verified: true,
      price: "$40/hour",
      tours: 380,
      initials: "JL",
      placeType: "Religious Sites & Architecture",
    },
    {
      name: "Sophie Martin",
      rating: 4.9,
      reviews: 312,
      city: "Paris, France",
      languages: ["French", "English", "German"],
      specialties: ["Photography", "Markets", "Shopping Districts"],
      verified: true,
      price: "$50/hour",
      tours: 620,
      initials: "SM",
      placeType: "Markets & Shopping",
    },
    {
      name: "Luc Moreau",
      rating: 4.7,
      reviews: 156,
      city: "Paris, France",
      languages: ["French", "English", "Italian"],
      specialties: ["Wine Tasting", "Restaurants", "Local Cuisine"],
      verified: true,
      price: "$42/hour",
      tours: 290,
      initials: "LM",
      placeType: "Food & Restaurants",
    },
    {
      name: "Yuki Tanaka",
      rating: 4.9,
      reviews: 445,
      city: "Tokyo, Japan",
      languages: ["Japanese", "English", "Mandarin"],
      specialties: ["Temples", "Traditional Culture", "Tea Ceremony"],
      verified: true,
      price: "$48/hour",
      tours: 720,
      initials: "YT",
      placeType: "Religious Sites & Culture",
    },
    {
      name: "Kenji Sato",
      rating: 4.8,
      reviews: 298,
      city: "Tokyo, Japan",
      languages: ["Japanese", "English"],
      specialties: ["Gaming Districts", "Anime Culture", "Technology"],
      verified: true,
      price: "$45/hour",
      tours: 410,
      initials: "KS",
      placeType: "Entertainment & Technology",
    },
    {
      name: "Akira Nakamura",
      rating: 4.9,
      reviews: 367,
      city: "Tokyo, Japan",
      languages: ["Japanese", "English", "Korean"],
      specialties: ["Parks", "Gardens", "Nature Walks"],
      verified: true,
      price: "$40/hour",
      tours: 530,
      initials: "AN",
      placeType: "Parks & Nature",
    },
    {
      name: "David Rodriguez",
      rating: 4.8,
      reviews: 521,
      city: "New York, USA",
      languages: ["English", "Spanish"],
      specialties: ["Museums", "Art Galleries", "Broadway"],
      verified: true,
      price: "$55/hour",
      tours: 890,
      initials: "DR",
      placeType: "Museums & Entertainment",
    },
    {
      name: "Emily Chen",
      rating: 4.7,
      reviews: 234,
      city: "New York, USA",
      languages: ["English", "Mandarin"],
      specialties: ["Food Markets", "Ethnic Neighborhoods", "Street Food"],
      verified: true,
      price: "$50/hour",
      tours: 380,
      initials: "EC",
      placeType: "Markets & Food",
    },
    {
      name: "Michael Brown",
      rating: 4.9,
      reviews: 678,
      city: "New York, USA",
      languages: ["English"],
      specialties: ["Landmarks", "Bridges", "Skyscrapers"],
      verified: true,
      price: "$60/hour",
      tours: 1100,
      initials: "MB",
      placeType: "Landmarks & Architecture",
    },
    {
      name: "Anna Garcia",
      rating: 4.9,
      reviews: 401,
      city: "Barcelona, Spain",
      languages: ["Spanish", "English", "Catalan"],
      specialties: ["Gaudi Architecture", "Gothic Quarter", "Modernism"],
      verified: true,
      price: "$44/hour",
      tours: 620,
      initials: "AG",
      placeType: "Architecture & History",
    },
    {
      name: "Pedro Martinez",
      rating: 4.8,
      reviews: 289,
      city: "Barcelona, Spain",
      languages: ["Spanish", "English"],
      specialties: ["Beaches", "Water Sports", "Coastal Tours"],
      verified: true,
      price: "$42/hour",
      tours: 450,
      initials: "PM",
      placeType: "Beaches & Recreation",
    },
    {
      name: "Carmen Lopez",
      rating: 4.7,
      reviews: 198,
      city: "Barcelona, Spain",
      languages: ["Spanish", "English", "French"],
      specialties: ["Tapas Bars", "Night Markets", "Local Cuisine"],
      verified: true,
      price: "$40/hour",
      tours: 310,
      initials: "CL",
      placeType: "Food & Nightlife",
    },
    {
      name: "Nida Pornpradit",
      rating: 4.9,
      reviews: 512,
      city: "Bangkok, Thailand",
      languages: ["Thai", "English"],
      specialties: ["Temples", "Buddhist Sites", "Royal Palaces"],
      verified: true,
      price: "$35/hour",
      tours: 780,
      initials: "NP",
      placeType: "Religious Sites & History",
    },
    {
      name: "Tom Wilson",
      rating: 4.8,
      reviews: 334,
      city: "Bangkok, Thailand",
      languages: ["English", "Thai"],
      specialties: ["Night Markets", "Street Food", "Shopping"],
      verified: true,
      price: "$38/hour",
      tours: 520,
      initials: "TW",
      placeType: "Markets & Shopping",
    },
    {
      name: "Somchai Patel",
      rating: 4.7,
      reviews: 267,
      city: "Bangkok, Thailand",
      languages: ["Thai", "English", "Hindi"],
      specialties: ["River Cruises", "Floating Markets", "Boat Tours"],
      verified: true,
      price: "$40/hour",
      tours: 410,
      initials: "SP",
      placeType: "Waterways & Markets",
    },
  ]

  const filteredGuides = tourGuides.filter((guide) => {
    const matchesCity = !selectedCity || guide.city.toLowerCase().includes(selectedCity.toLowerCase())
    const matchesSearch =
      !searchQuery ||
      guide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.languages.some((lang) => lang.toLowerCase().includes(searchQuery.toLowerCase())) ||
      guide.specialties.some((spec) => spec.toLowerCase().includes(searchQuery.toLowerCase())) ||
      guide.placeType.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCity && matchesSearch
  })

  const handleSearch = () => {
    setShowResults(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Compass className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">Tour Guide Finder</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Find trusted and verified tour guides to safely explore your destination
            </p>
          </div>

          {/* Search Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Find Your Perfect Guide</CardTitle>
              <CardDescription>Search by location, language, specialty, or place type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>City or Region</Label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paris">Paris, France</SelectItem>
                      <SelectItem value="tokyo">Tokyo, Japan</SelectItem>
                      <SelectItem value="newyork">New York, USA</SelectItem>
                      <SelectItem value="barcelona">Barcelona, Spain</SelectItem>
                      <SelectItem value="bangkok">Bangkok, Thailand</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Search</Label>
                  <Input
                    placeholder="Language, specialty, place type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button className="w-full" onClick={handleSearch}>
                    <Search className="h-4 w-4 mr-2" />
                    Search Guides
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Verification Info */}
          <Card className="mb-8 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                All Guides Are Verified
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Background checked</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Licensed professionals</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Verified reviews</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Insurance covered</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          {showResults && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">
                  {filteredGuides.length} Guide{filteredGuides.length !== 1 ? "s" : ""} Found
                </h2>
                {(selectedCity || searchQuery) && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedCity("")
                      setSearchQuery("")
                      setShowResults(false)
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Tour Guides Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {(showResults ? filteredGuides : tourGuides).map((guide, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                        {guide.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-xl">{guide.name}</CardTitle>
                            {guide.verified && (
                              <Badge className="gap-1">
                                <Shield className="h-3 w-3" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                            <MapPin className="h-4 w-4" />
                            <span>{guide.city}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {guide.placeType}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mb-3 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          <span className="font-semibold">{guide.rating}</span>
                          <span className="text-sm text-muted-foreground">({guide.reviews} reviews)</span>
                        </div>
                        <Badge variant="secondary" className="gap-1">
                          <Award className="h-3 w-3" />
                          {guide.tours} tours
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold mb-2">Languages:</p>
                    <div className="flex flex-wrap gap-2">
                      {guide.languages.map((lang, idx) => (
                        <Badge key={idx} variant="outline">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-2">
                      {guide.specialties.map((spec, idx) => (
                        <Badge key={idx} variant="secondary">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <div className="text-2xl font-bold text-primary">{guide.price}</div>
                      <div className="text-xs text-muted-foreground">Per hour</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline">View Profile</Button>
                      <Button>Book Now</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Results Message */}
          {showResults && filteredGuides.length === 0 && (
            <Card className="mb-8">
              <CardContent className="py-12 text-center">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No guides found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria or browse all guides</p>
              </CardContent>
            </Card>
          )}

          {/* Tips for Hiring Guides */}
          <Card>
            <CardHeader>
              <CardTitle>Tips for Hiring a Tour Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Verify Credentials</p>
                      <p className="text-sm text-muted-foreground">
                        Always check for official licensing and certification
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Read Reviews</p>
                      <p className="text-sm text-muted-foreground">Check recent reviews from verified travelers</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Discuss Itinerary</p>
                      <p className="text-sm text-muted-foreground">
                        Clarify tour details, duration, and inclusions upfront
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Agree on Price</p>
                      <p className="text-sm text-muted-foreground">
                        Confirm total cost and payment method before starting
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Meet in Public</p>
                      <p className="text-sm text-muted-foreground">
                        Arrange meeting at hotel lobby or tourist information center
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Share Your Plans</p>
                      <p className="text-sm text-muted-foreground">Let someone know your itinerary and guide details</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
