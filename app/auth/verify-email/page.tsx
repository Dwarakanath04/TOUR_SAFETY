"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email")

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-balance">Check Your Email</h1>
            <p className="text-muted-foreground text-pretty">We've sent you a verification link</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Verify Your Email</CardTitle>
              <CardDescription>
                {email ? (
                  <>
                    We sent a verification link to <span className="font-medium text-foreground">{email}</span>
                  </>
                ) : (
                  "Please check your email and click the verification link to complete your registration"
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-muted p-4 text-sm">
                <p className="font-medium mb-2">What's next?</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Check your inbox for the verification email</li>
                  <li>Click the verification link in the email</li>
                  <li>You'll be redirected back to TourSafe</li>
                  <li>Start exploring safety features</li>
                </ul>
              </div>

              <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4 text-sm">
                <p className="font-medium text-amber-700 dark:text-amber-400 mb-2">Email not arriving?</p>
                <ul className="list-disc list-inside space-y-1 text-amber-600 dark:text-amber-300">
                  <li>Check your spam or junk folder</li>
                  <li>Wait a few minutes and refresh your inbox</li>
                  <li>Make sure you entered the correct email address</li>
                  <li>Try registering again if the link expired</li>
                </ul>
              </div>

              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/auth/login">Back to Login</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
