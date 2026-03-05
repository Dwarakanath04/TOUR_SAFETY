"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Search, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function PriceCheckerPage() {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [searchItem, setSearchItem] = useState("")
  const [priceResult, setPriceResult] = useState<any>(null)

  const categories = [
    "Food & Dining",
    "Clothing & Accessories",
    "Transportation",
    "Accommodation",
    "Tours & Activities",
    "Souvenirs & Gifts",
  ]

  const popularItems = [
    { name: "Restaurant Meal (Mid-range)", typical: "$15-25", location: "Paris, France" },
    { name: "Coffee (Cappuccino)", typical: "$3-5", location: "Paris, France" },
    { name: "Taxi Ride (5km)", typical: "$12-18", location: "Paris, France" },
    { name: "Museum Entry", typical: "$10-20", location: "Paris, France" },
    { name: "Eiffel Tower Ticket", typical: "$17-28", location: "Paris, France" },
    { name: "Metro Ticket", typical: "$2-3", location: "Paris, France" },
  ]

  const handleCheck = () => {
    // Simulate price check
    setPriceResult({
      item: searchItem || "Restaurant Meal",
      category: selectedCategory || "Food & Dining",
      typical: "$15-25",
      reported: "$35",
      status: "overpriced",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">Price Checker</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Verify prices of goods and services to prevent being overcharged while traveling
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Price Check Form */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Check a Price</CardTitle>
                <CardDescription>Enter the item or service you want to verify</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Item or Service</Label>
                  <Input
                    placeholder="e.g., Restaurant meal, taxi ride, souvenir..."
                    value={searchItem}
                    onChange={(e) => setSearchItem(e.target.value)}
                  />
                </div>

                <Button className="w-full" onClick={handleCheck}>
                  <Search className="h-4 w-4 mr-2" />
                  Check Price
                </Button>

                {priceResult && (
                  <Card
                    className={`mt-6 ${priceResult.status === "overpriced" ? "border-destructive" : "border-green-500"}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle>{priceResult.item}</CardTitle>
                          <CardDescription>{priceResult.category}</CardDescription>
                        </div>
                        {priceResult.status === "overpriced" ? (
                          <Badge variant="destructive" className="gap-1">
                            <AlertCircle className="h-3 w-3" />
                            Overpriced
                          </Badge>
                        ) : (
                          <Badge className="gap-1 bg-green-500">
                            <CheckCircle className="h-3 w-3" />
                            Fair Price
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Typical Price Range</div>
                          <div className="text-2xl font-bold text-green-600">{priceResult.typical}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Price You Were Quoted</div>
                          <div className="text-2xl font-bold text-destructive">{priceResult.reported}</div>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm">
                          <strong>Warning:</strong> The quoted price is significantly higher than typical prices in this
                          area. Consider negotiating or finding an alternative.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>

            {/* Popular Items */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Popular Items
                  </CardTitle>
                  <CardDescription>Frequently checked prices</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {popularItems.map((item, index) => (
                    <button
                      key={index}
                      className="w-full text-left p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                      onClick={() => {
                        setSearchItem(item.name)
                        setPriceResult({
                          item: item.name,
                          category: "Food & Dining",
                          typical: item.typical,
                          reported: item.typical.split("-")[1],
                          status: "fair",
                        })
                      }}
                    >
                      <div className="font-medium text-sm mb-1">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.typical}</div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-sm">Tips for Fair Pricing</CardTitle>
                </CardHeader>
                <CardContent className="text-xs space-y-2 text-muted-foreground">
                  <p>• Research typical prices before purchasing</p>
                  <p>• Ask locals for price recommendations</p>
                  <p>• Be willing to walk away if overcharged</p>
                  <p>• Use official vendors when possible</p>
                  <p>• Keep receipts and report overcharging</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Price Checker Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">12,500+</div>
                  <div className="text-sm text-muted-foreground">Prices Verified</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">3,200</div>
                  <div className="text-sm text-muted-foreground">Overcharging Reports</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">$450K</div>
                  <div className="text-sm text-muted-foreground">Saved by Travelers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">180+</div>
                  <div className="text-sm text-muted-foreground">Cities Covered</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
