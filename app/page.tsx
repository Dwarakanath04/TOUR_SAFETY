import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Shield,
  AlertTriangle,
  MapPin,
  DollarSign,
  Users,
  MessageSquare,
  Bell,
  CreditCard,
  NavigationIcon,
  UserPlus,
  Lock,
} from "lucide-react"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"

export default async function HomePage() {
  const user = await getCurrentUser()

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Travel Safety Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">About TourSafe</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              TourSafe is a comprehensive travel safety platform designed to protect tourists worldwide. Our mission is
              to make every journey safer through real-time scam alerts, emergency assistance, fare transparency, and a
              vibrant community of travelers sharing experiences.
            </p>
          </div>

          {!user && (
            <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 rounded-2xl p-8 md:p-12 border border-primary/20 mb-16">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Community Today</h2>
                <p className="text-muted-foreground text-lg">
                  Create an account to access all safety features and protect yourself while traveling
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <Button size="lg" asChild className="flex-1">
                  <Link href="/auth/register" className="flex items-center gap-2">
                    <UserPlus className="h-5 w-5" />
                    Create Account
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="flex-1 border-2 bg-transparent">
                  <Link href="/auth/login" className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Sign In
                  </Link>
                </Button>
              </div>

              <div className="mt-8 text-center text-sm text-muted-foreground">
                <p>
                  Already have an account?{" "}
                  <Link href="/auth/login" className="text-primary font-medium hover:underline">
                    Sign in here
                  </Link>
                </p>
                <p className="mt-2">
                  New to TourSafe?{" "}
                  <Link href="/auth/register" className="text-primary font-medium hover:underline">
                    Register now
                  </Link>
                </p>
              </div>
            </div>
          )}

          {/* About Our Mission */}
          <section className="bg-muted/30 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Mission</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <Shield className="h-10 w-10 text-primary mb-2" />
                      <CardTitle>Safety First</CardTitle>
                      <CardDescription>
                        We prioritize traveler safety by providing real-time information about scams, frauds, and
                        dangerous areas. Our platform empowers tourists with knowledge to make informed decisions.
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader>
                      <Users className="h-10 w-10 text-primary mb-2" />
                      <CardTitle>Community Driven</CardTitle>
                      <CardDescription>
                        Built on the collective experiences of travelers worldwide. Every report, review, and tip shared
                        helps protect fellow tourists and creates a safer travel ecosystem.
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader>
                      <Bell className="h-10 w-10 text-primary mb-2" />
                      <CardTitle>Real-Time Updates</CardTitle>
                      <CardDescription>
                        Stay informed with instant notifications about emerging threats and scams in your area. Our
                        alert system ensures you're always one step ahead of potential dangers.
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader>
                      <Lock className="h-10 w-10 text-primary mb-2" />
                      <CardTitle>Verified Information</CardTitle>
                      <CardDescription>
                        All reports and data are verified by our community and moderation team to ensure accuracy and
                        reliability. Trust the information you receive on TourSafe.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Key Features</h2>
                <p className="text-muted-foreground text-lg">Everything you need to stay safe while traveling</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {/* Cab Fare Estimation */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <DollarSign className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Cab Fare Estimation</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Accurately estimate cab fares to avoid overcharging while exploring new cities.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/fare-calculator">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* SOS Alert */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <AlertTriangle className="h-10 w-10 text-destructive mb-2" />
                    <CardTitle className="text-primary">SOS Alert</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Send an instant SOS alert in case of emergency for immediate assistance.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/emergency">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Report Scams */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <MapPin className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Report Scams</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Report scams and fraudulent activities in real-time to warn fellow tourists.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/community">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Tourist Chatroom */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <MessageSquare className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Tourist Chatroom</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Join a chatroom of fellow tourists in your area to share experiences and tips.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/chatroom">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Real-Time Scam Alerts */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Bell className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Real-Time Scam Alerts</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Receive real-time notifications about scams occurring nearby to avoid fraud.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/alerts">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Price Checker */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CreditCard className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Price Checker</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Verify prices of food, clothing, and services to prevent being overcharged.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/price-checker">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Location-Based Services */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <NavigationIcon className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Location-Based Services</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Get recommendations and warnings based on your current location while traveling.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/location-services">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Secure Payments */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CreditCard className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Secure Payments</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Use secure and trusted methods of payment to avoid fraudulent transactions.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/secure-payments">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Tour Guide Finder */}
                <Card className="bg-background hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Users className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-primary">Tour Guide Finder</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Find trusted and verified tour guides to safely explore the area.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/tour-guides">
                      <Button className="bg-primary hover:bg-primary/90">Learn More</Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="bg-muted/30 py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">How TourSafe Works</h2>
                <p className="text-muted-foreground text-lg">Simple, effective, and community-driven</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="text-center">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="font-bold text-xl mb-2">Check Your Area</h3>
                  <p className="text-muted-foreground">
                    View the interactive map to see reported scams and safety issues in your location
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="font-bold text-xl mb-2">Stay Informed</h3>
                  <p className="text-muted-foreground">
                    Read community reports and use our tools to verify fares and avoid scams
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="font-bold text-xl mb-2">Contribute Back</h3>
                  <p className="text-muted-foreground">
                    Share your experiences to help protect other travelers in the community
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10K+</div>
                <div className="text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5K+</div>
                <div className="text-muted-foreground">Reports Filed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">150+</div>
                <div className="text-muted-foreground">Cities Covered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99%</div>
                <div className="text-muted-foreground">Safety Rating</div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          {!user && (
            <section className="bg-primary text-primary-foreground py-16">
              <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Travel Safely?</h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                  Join thousands of travelers who trust TourSafe to protect them on their journeys
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/auth/register">Create Free Account</Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                    asChild
                  >
                    <Link href="/auth/login">Sign In</Link>
                  </Button>
                </div>
              </div>
            </section>
          )}

          {/* Footer */}
          <footer className="border-t py-12">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8">
                <div>
                  <div className="flex items-center gap-2 font-bold text-xl mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                    <span>TourSafe</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Making travel safer, one journey at a time.</p>
                </div>

                <div>
                  <h4 className="font-bold mb-4">Features</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <Link href="/scam-map" className="hover:text-foreground">
                        Scam Map
                      </Link>
                    </li>
                    <li>
                      <Link href="/emergency" className="hover:text-foreground">
                        Emergency SOS
                      </Link>
                    </li>
                    <li>
                      <Link href="/fare-calculator" className="hover:text-foreground">
                        Fare Calculator
                      </Link>
                    </li>
                    <li>
                      <Link href="/community" className="hover:text-foreground">
                        Community
                      </Link>
                    </li>
                    <li>
                      <Link href="/chatroom" className="hover:text-foreground">
                        Tourist Chatroom
                      </Link>
                    </li>
                    <li>
                      <Link href="/alerts" className="hover:text-foreground">
                        Real-Time Scam Alerts
                      </Link>
                    </li>
                    <li>
                      <Link href="/price-checker" className="hover:text-foreground">
                        Price Checker
                      </Link>
                    </li>
                    <li>
                      <Link href="/location-services" className="hover:text-foreground">
                        Location-Based Services
                      </Link>
                    </li>
                    <li>
                      <Link href="/secure-payments" className="hover:text-foreground">
                        Secure Payments
                      </Link>
                    </li>
                    <li>
                      <Link href="/tour-guides" className="hover:text-foreground">
                        Tour Guide Finder
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-4">Company</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        Contact
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        Blog
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        Careers
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-4">Legal</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        Terms of Service
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-foreground">
                        Cookie Policy
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} TourSafe. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  )
}
