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
          <h1 className="text-5xl font-bold tracking-tight mb-4">Library Management System</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Manage student enrollments, track payments, and simplify library operations
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
      </section>
    </div>
  );
}
