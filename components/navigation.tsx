"use client"

import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Shield, Menu, X } from "lucide-react"
import { useState } from "react"
import { UserNav } from "@/components/user-nav"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const features = [
    { name: "Scam Map", href: "/scam-map", description: "View reported scam locations" },
    { name: "Emergency SOS", href: "/emergency", description: "Get immediate help" },
    { name: "Fare Calculator", href: "/fare-calculator", description: "Check fair taxi prices" },
    { name: "Community Reports", href: "/community", description: "Share experiences" },
    { name: "Tourist Chatroom", href: "/chatroom", description: "Connect with travelers" },
    { name: "Real-Time Alerts", href: "/alerts", description: "Get scam notifications" },
    { name: "Price Checker", href: "/price-checker", description: "Verify item prices" },
    { name: "Location Services", href: "/location-services", description: "Location-based warnings" },
    { name: "Secure Payments", href: "/secure-payments", description: "Payment safety tips" },
    { name: "Tour Guide Finder", href: "/tour-guides", description: "Find verified guides" },
  ]

  return (
    <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Shield className="h-6 w-6 text-primary" />
            <span>TourSafe</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Features</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[600px] grid-cols-2">
                      {features.map((feature) => (
                        <Link
                          key={feature.href}
                          href={feature.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{feature.name}</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {feature.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Link href="/scam-map" className="text-sm font-medium hover:text-primary transition-colors">
              Scam Map
            </Link>
            <Link href="/emergency" className="text-sm font-medium hover:text-primary transition-colors">
              Emergency
            </Link>
            <Link href="/community" className="text-sm font-medium hover:text-primary transition-colors">
              Community
            </Link>
            <UserNav />
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t max-h-[70vh] overflow-y-auto">
            <div className="flex flex-col gap-4">
              {features.map((feature) => (
                <Link
                  key={feature.href}
                  href={feature.href}
                  className="text-sm font-medium hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {feature.name}
                </Link>
              ))}
              <div className="pt-2 border-t">
                <UserNav />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
