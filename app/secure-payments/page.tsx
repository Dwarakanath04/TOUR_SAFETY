import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Shield, CheckCircle, AlertTriangle, Lock, Smartphone } from "lucide-react"
import Link from "next/link"

export default function SecurePaymentsPage() {
  const paymentMethods = [
    {
      name: "Credit/Debit Cards",
      icon: CreditCard,
      security: "high",
      description: "Use cards with chip technology and notify your bank before traveling",
      tips: [
        "Enable transaction notifications",
        "Use cards with travel insurance",
        "Keep emergency card info separate",
      ],
    },
    {
      name: "Mobile Payments",
      icon: Smartphone,
      security: "high",
      description: "Apple Pay, Google Pay, and similar services offer secure tokenization",
      tips: ["Set up biometric authentication", "Check merchant verification", "Monitor all transactions"],
    },
    {
      name: "Prepaid Travel Cards",
      icon: Lock,
      security: "medium",
      description: "Load specific amounts to limit exposure if compromised",
      tips: ["Register card for protection", "Keep backup payment method", "Check foreign transaction fees"],
    },
  ]

  const scamTypes = [
    {
      type: "Card Skimming",
      risk: "High",
      description: "Devices attached to ATMs or card readers steal card information",
      prevention: "Inspect card readers, use ATMs inside banks, cover PIN entry",
    },
    {
      type: "Fake Payment Terminals",
      risk: "High",
      description: "Fraudulent card readers used by dishonest merchants",
      prevention: "Verify merchant legitimacy, request receipts, check statements daily",
    },
    {
      type: "Currency Exchange Scams",
      risk: "Medium",
      description: "Inflated exchange rates or hidden fees at unofficial exchanges",
      prevention: "Use official banks or ATMs, avoid street money changers",
    },
    {
      type: "Overcharging",
      risk: "Medium",
      description: "Merchants charging significantly more than advertised prices",
      prevention: "Verify prices before purchase, request itemized receipts",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">Secure Payments</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Learn how to protect your money and avoid fraudulent transactions while traveling
            </p>
          </div>

          {/* Secure Payment Methods */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Recommended Payment Methods</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {paymentMethods.map((method, index) => {
                const Icon = method.icon
                return (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Icon className="h-8 w-8 text-primary" />
                        <Badge variant={method.security === "high" ? "default" : "secondary"}>
                          {method.security === "high" ? "High Security" : "Medium Security"}
                        </Badge>
                      </div>
                      <CardTitle>{method.name}</CardTitle>
                      <CardDescription>{method.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm font-semibold">Best Practices:</p>
                        <ul className="space-y-1">
                          {method.tips.map((tip, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Common Scams */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Common Payment Scams to Avoid</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {scamTypes.map((scam, index) => (
                <Card key={index} className="border-l-4 border-l-destructive">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <CardTitle className="text-lg">{scam.type}</CardTitle>
                      </div>
                      <Badge variant={scam.risk === "High" ? "destructive" : "secondary"}>{scam.risk} Risk</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{scam.description}</p>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm font-semibold mb-1">How to Prevent:</p>
                      <p className="text-sm text-muted-foreground">{scam.prevention}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Safety Checklist */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Payment Safety Checklist</CardTitle>
              <CardDescription>Follow these guidelines for secure transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Notify Your Bank</p>
                    <p className="text-sm text-muted-foreground">Inform them of travel dates and destinations</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Check Statements Daily</p>
                    <p className="text-sm text-muted-foreground">Monitor for unauthorized transactions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Use Secure Networks</p>
                    <p className="text-sm text-muted-foreground">Avoid public WiFi for financial transactions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Keep Receipts</p>
                    <p className="text-sm text-muted-foreground">Verify charges and report discrepancies</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Separate Payment Methods</p>
                    <p className="text-sm text-muted-foreground">Don't carry all cards in one place</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Emergency Contact Info</p>
                    <p className="text-sm text-muted-foreground">Save bank numbers for lost/stolen cards</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Actions */}
          <Card className="bg-destructive/5 border-destructive/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                If Your Payment Method is Compromised
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">1.</span>
                  <div>
                    <p className="font-semibold">Contact Your Bank Immediately</p>
                    <p className="text-sm text-muted-foreground">Report the issue and freeze your card</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">2.</span>
                  <div>
                    <p className="font-semibold">Document Everything</p>
                    <p className="text-sm text-muted-foreground">Keep records of transactions, locations, and times</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">3.</span>
                  <div>
                    <p className="font-semibold">File a Police Report</p>
                    <p className="text-sm text-muted-foreground">
                      Local authorities may need this for fraud investigation
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">4.</span>
                  <div>
                    <p className="font-semibold">Monitor Credit Reports</p>
                    <p className="text-sm text-muted-foreground">Check for identity theft after returning home</p>
                  </div>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="mt-8 bg-primary text-primary-foreground">
            <CardContent className="py-8 text-center">
              <h3 className="text-2xl font-bold mb-2">Report Payment Fraud</h3>
              <p className="mb-4 opacity-90">Help protect other travelers by reporting fraudulent merchants</p>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/community">Submit a Report</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
