import { Mail, Phone, MapPin } from "lucide-react";

export function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background px-6 py-6 mt-auto">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-foreground">About</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              LibraryHub is a comprehensive student management system designed for libraries and educational institutions to manage enrollments, subscriptions, and renewals efficiently.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-foreground">Information</h3>
            <ul className="space-y-2">
              <li>
                <a href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/enroll" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Students
                </a>
              </li>
              <li>
                <a href="/renewal-reminders" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Renewals
                </a>
              </li>
              <li>
                <a href="/about-us" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-foreground">Support</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a href="mailto:support@libraryhub.com" className="text-sm text-primary hover:underline">
                    support@libraryhub.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a href="tel:+91-000-0000-00" className="text-sm text-primary hover:underline">
                    +91-000-0000-00
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p className="text-sm text-muted-foreground">Your Library, City, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} LibraryHub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
