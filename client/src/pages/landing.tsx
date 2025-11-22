import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Shield, Settings, BarChart3 } from "lucide-react";

const studentPlans = [
  {
    name: "Basic",
    price: "499",
    period: "month",
    features: [
      "Borrow up to 3 books",
      "14-day checkout period",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "999",
    period: "month",
    features: [
      "Borrow up to 10 books",
      "30-day checkout period",
      "Priority support",
      "Hold up to 5 books",
    ],
    popular: true,
  },
  {
    name: "Annual",
    price: "9999",
    period: "year",
    features: [
      "Unlimited book borrowing",
      "60-day checkout period",
      "24/7 support",
      "Free late fee waivers",
    ],
    popular: false,
  },
];

const ownerPlans = [
  {
    name: "Starter",
    price: "4999",
    period: "month",
    features: [
      "Manage up to 50 students",
      "Payment tracking (Cash & UPI)",
      "Enrollment management",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "9999",
    period: "month",
    features: [
      "Manage up to 500 students",
      "Advanced payment tracking",
      "Renewal reminders",
      "Excel export",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "19999",
    period: "month",
    features: [
      "Unlimited students",
      "Custom analytics",
      "Multi-user access",
      "Dedicated support",
      "Monthly reports",
    ],
    popular: false,
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      <header className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">LibraryHub</span>
            </div>
            <Link href="/login">
              <Button variant="ghost" data-testid="button-owner-login">
                <Settings className="h-4 w-4 mr-2" />
                Owner Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-3">Student Membership Plans</h1>
            <p className="text-lg text-muted-foreground">
              Choose a plan and start borrowing books today
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {studentPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative hover-elevate ${plan.popular ? "border-primary" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <Badge variant="default">Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹{plan.price}</span>
                    <span className="text-muted-foreground">
                      /{plan.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/enroll">
                    <Button className="w-full" variant={plan.popular ? "default" : "outline"} data-testid={`button-select-student-${plan.name.toLowerCase()}`}>
                      Select Plan
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="border-t pt-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold tracking-tight mb-3">Library Owner Plans</h2>
              <p className="text-lg text-muted-foreground">
                Manage your library with powerful enrollment and payment tracking
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {ownerPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative hover-elevate ${plan.popular ? "border-primary" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-0 right-0 flex justify-center">
                      <Badge variant="default">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      {plan.name}
                    </CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">₹{plan.price}</span>
                      <span className="text-muted-foreground">
                        /{plan.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-2">
                          <BarChart3 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/login">
                      <Button className="w-full" variant={plan.popular ? "default" : "outline"} data-testid={`button-select-owner-${plan.name.toLowerCase()}`}>
                        Get Started
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
