import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Shield } from "lucide-react";

const pricingPlans = [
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
          </div>
        </div>
      </header>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-3">Library Membership Plans</h1>
            <p className="text-lg text-muted-foreground">
              Choose a plan and start borrowing books today
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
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
                    <Button className="w-full" variant={plan.popular ? "default" : "outline"} data-testid={`button-select-${plan.name.toLowerCase()}`}>
                      Select Plan
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
