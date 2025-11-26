import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, LogIn, ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="border-b sticky top-0 z-50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground font-bold">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">LibraryHub</span>
            </div>
            <Link href="/login">
              <Button variant="outline" size="sm" data-testid="button-header-login">
                <LogIn className="h-4 w-4 mr-1" />
                Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm font-semibold text-primary">Revolutionize Library Management</span>
            </div>
            
            <h1 className="text-6xl sm:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Manage Your Library
              <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Effortlessly
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Complete library management solution for student enrollments, payment tracking, and automated renewals. Perfect for educational institutions of all sizes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/enroll">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 text-lg px-8 py-6" data-testid="button-enroll-hero">
                  <Users className="h-5 w-5 mr-2" />
                  Enroll Student Now
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6" data-testid="button-owner-login-hero">
                  <LogIn className="h-5 w-5 mr-2" />
                  Owner Access
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-16 border-t border-border">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Automated Renewals</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">Instant</div>
              <p className="text-muted-foreground">Payment Processing</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">Real-time</div>
              <p className="text-muted-foreground">Tracking & Reports</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-card/30 border-y border-border">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground text-lg">Everything you need to manage your library effectively</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Easy Student Enrollment</h3>
              <p className="text-muted-foreground mb-4">Quick enrollment with Aadhar number verification and seat assignment tracking</p>
              <div className="text-sm text-primary font-semibold group-hover:translate-x-1 transition-transform">Learn more →</div>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-xl border border-border bg-card hover:border-secondary/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-secondary/60 text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Payment Management</h3>
              <p className="text-muted-foreground mb-4">Support for Cash and UPI payments with comprehensive tracking and reporting</p>
              <div className="text-sm text-secondary font-semibold group-hover:translate-x-1 transition-transform">Learn more →</div>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Renewal Reminders</h3>
              <p className="text-muted-foreground mb-4">Automated renewal tracking with urgent notifications for expiring memberships</p>
              <div className="text-sm text-primary font-semibold group-hover:translate-x-1 transition-transform">Learn more →</div>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 rounded-xl border border-border bg-card hover:border-secondary/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-secondary/60 text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Owner-Only Access</h3>
              <p className="text-muted-foreground mb-4">Secure authentication ensures only authorized owners can access the system</p>
              <div className="text-sm text-secondary font-semibold group-hover:translate-x-1 transition-transform">Learn more →</div>
            </div>

            {/* Feature 5 */}
            <div className="group p-8 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Comprehensive Dashboard</h3>
              <p className="text-muted-foreground mb-4">Real-time insights with analytics, charts, and detailed student information</p>
              <div className="text-sm text-primary font-semibold group-hover:translate-x-1 transition-transform">Learn more →</div>
            </div>

            {/* Feature 6 */}
            <div className="group p-8 rounded-xl border border-border bg-card hover:border-secondary/50 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-secondary/60 text-primary-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Excel Export</h3>
              <p className="text-muted-foreground mb-4">Export all student data and reports to Excel for offline analysis</p>
              <div className="text-sm text-secondary font-semibold group-hover:translate-x-1 transition-transform">Learn more →</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-12">
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">Join educational institutions managing their library efficiently with LibraryHub.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/enroll">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30" data-testid="button-cta-enroll">
                  <Users className="h-5 w-5 mr-2" />
                  Start Enrollment
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" data-testid="button-cta-login">
                  Owner Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 px-4 py-8">
        <div className="container mx-auto text-center text-muted-foreground">
          <p className="text-sm">© 2025 LibraryHub. Revolutionizing library management. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
