import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, LogIn } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">LibraryHub</span>
          </div>
        </div>
      </header>

      <section className="flex items-center justify-center min-h-[calc(100vh-60px)] px-4">
        <div className="text-center max-w-2xl">
          <div className="mb-8 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <BookOpen className="h-12 w-12" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Library Management System
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Manage student enrollments, track payments, and simplify library operations
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/enroll">
              <Button size="lg" data-testid="button-enroll">
                <Users className="h-5 w-5 mr-2" />
                Enroll Student
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" data-testid="button-owner-login">
                <LogIn className="h-5 w-5 mr-2" />
                Owner Login
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="text-2xl mb-2">📚</div>
              <h3 className="font-semibold mb-2">Easy Enrollment</h3>
              <p className="text-sm text-muted-foreground">Quick student enrollment with Aadhar and seat tracking</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="text-2xl mb-2">💰</div>
              <h3 className="font-semibold mb-2">Payment Tracking</h3>
              <p className="text-sm text-muted-foreground">Monitor Cash and UPI payments in real-time</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="text-2xl mb-2">🔔</div>
              <h3 className="font-semibold mb-2">Smart Renewals</h3>
              <p className="text-sm text-muted-foreground">Automated renewal reminders and tracking</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
