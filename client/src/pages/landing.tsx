import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Bell, CreditCard, TrendingUp, Shield } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Student Management",
    description: "Comprehensive student profiles with enrollment tracking, contact details, and subscription status at a glance.",
  },
  {
    icon: CreditCard,
    title: "Fee Tracking",
    description: "Automated fee calculation, payment processing through Stripe, and complete payment history for every student.",
  },
  {
    icon: Bell,
    title: "Automated Reminders",
    description: "Never miss a payment with scheduled email notifications for upcoming and overdue subscription fees.",
  },
];

const pricingPlans = [
  {
    name: "Basic",
    price: "$9.99",
    period: "month",
    features: [
      "Borrow up to 3 books",
      "14-day checkout period",
      "Email support",
      "Access to digital catalog",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "$19.99",
    period: "month",
    features: [
      "Borrow up to 10 books",
      "30-day checkout period",
      "Priority support",
      "Early access to new releases",
      "Hold up to 5 books",
    ],
    popular: true,
  },
  {
    name: "Annual",
    price: "$199.99",
    period: "year",
    features: [
      "Unlimited book borrowing",
      "60-day checkout period",
      "24/7 priority support",
      "Exclusive events access",
      "Free late fee waivers (2x/year)",
    ],
    popular: false,
  },
];

const stats = [
  { label: "Students Managed", value: "2,500+" },
  { label: "Libraries Using", value: "150+" },
  { label: "On-time Payments", value: "98%" },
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
            <Link href="/dashboard">
              <Button data-testid="button-enter-system">Enter System</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" variant="secondary">
                Modern Library Management
              </Badge>
              <h1 className="text-5xl font-bold tracking-tight mb-6">
                Transform Your Library Operations
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                A comprehensive subscription-based library management system with automated fee tracking, 
                student management, and seamless payment processing.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/dashboard">
                  <Button size="lg" data-testid="button-start-free-trial">
                    Start Free Trial
                  </Button>
                </Link>
                <Button size="lg" variant="outline" data-testid="button-view-demo">
                  View Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <Card className="hover-elevate">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle>Dashboard Preview</CardTitle>
                    <Badge variant="secondary">Live</Badge>
                  </div>
                  <CardDescription>Real-time analytics and insights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Students</p>
                        <p className="text-2xl font-bold">1,247</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Active</p>
                        <p className="text-2xl font-bold">892</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Revenue</p>
                        <p className="text-2xl font-bold">$12.4k</p>
                      </div>
                    </div>
                    <div className="h-32 bg-muted rounded-md flex items-center justify-center">
                      <TrendingUp className="h-12 w-12 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-muted/50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage your library efficiently and effectively
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Subscription Plans</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your reading needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative hover-elevate ${plan.popular ? "border-primary" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <Badge variant="default">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-6"
                    variant={plan.popular ? "default" : "outline"}
                    data-testid={`button-select-${plan.name.toLowerCase()}`}
                  >
                    Select Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 border-t">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5" />
                <span className="font-bold">LibraryHub</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Modern library management made simple and efficient.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Features</li>
                <li>Pricing</li>
                <li>Security</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Documentation</li>
                <li>Support</li>
                <li>API</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About</li>
                <li>Contact</li>
                <li>Privacy</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2024 LibraryHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
