import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, LogIn, Library } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <header className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur animate-slide-down">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-primary to-orange-500 text-primary-foreground animate-pulse">
              <Library className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">LibraryHub</span>
          </div>
        </div>
      </header>

      <section className="flex items-center justify-center min-h-[calc(100vh-60px)] px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute top-20 left-10 w-40 h-40 opacity-5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1"/>
            <path d="M50 20 L60 35 L75 35 L65 45 L70 60 L50 50 L30 60 L35 45 L25 35 L40 35 Z" fill="currentColor"/>
          </svg>
          <svg className="absolute bottom-20 right-10 w-48 h-48 opacity-5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="15" width="70" height="70" stroke="currentColor" strokeWidth="1" rx="5"/>
            <line x1="50" y1="20" x2="50" y2="80" stroke="currentColor" strokeWidth="0.5"/>
            <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="0.5"/>
          </svg>
        </div>

        <div className="text-center max-w-2xl animate-fade-in">
          <div className="mb-6 animate-scale-in inline-block">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-green-600 text-primary-foreground shadow-xl">
              <BookOpen className="h-10 w-10" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight mb-4 animate-slide-down">
            Library Management System
          </h1>
          <p className="text-xl text-muted-foreground mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Manage student enrollments, track payments, and simplify library operations
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/enroll">
              <Button size="lg" data-testid="button-enroll" className="animate-stagger-1 hover-elevate">
                <Users className="h-5 w-5 mr-2" />
                Enroll Student
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" data-testid="button-owner-login" className="animate-stagger-2 hover-elevate">
                <LogIn className="h-5 w-5 mr-2" />
                Owner Login
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-muted/50 border border-border animate-stagger-1 hover-elevate">
              <div className="text-primary text-3xl font-bold mb-2">📚</div>
              <h3 className="font-semibold">Easy Enrollment</h3>
              <p className="text-sm text-muted-foreground">Quick student enrollment with Aadhar and seat tracking</p>
            </div>
            <div className="p-6 rounded-lg bg-muted/50 border border-border animate-stagger-2 hover-elevate">
              <div className="text-green-600 text-3xl font-bold mb-2">💰</div>
              <h3 className="font-semibold">Payment Tracking</h3>
              <p className="text-sm text-muted-foreground">Monitor Cash and UPI payments in real-time</p>
            </div>
            <div className="p-6 rounded-lg bg-muted/50 border border-border animate-stagger-3 hover-elevate">
              <div className="text-orange-600 text-3xl font-bold mb-2">🔔</div>
              <h3 className="font-semibold">Smart Renewals</h3>
              <p className="text-sm text-muted-foreground">Automated renewal reminders and tracking</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
