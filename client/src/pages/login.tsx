import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Check username and password
    if (username === "lms2025" && password === "lms@2025") {
      localStorage.setItem("libraryOwnerAuth", "true");
      toast({
        title: "Login Successful",
        description: "Welcome to LibraryHub",
      });
      setLocation("/dashboard");
    } else {
      toast({
        title: "Invalid Credentials",
        description: "Please try again",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted p-4 animate-fade-in">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute top-10 left-10 w-24 h-24 opacity-10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2"/>
          <path d="M30 50 L50 30 L70 50 L50 70 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
        <svg className="absolute bottom-10 right-10 w-32 h-32 opacity-10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" stroke="currentColor" strokeWidth="2" rx="10"/>
          <line x1="50" y1="20" x2="50" y2="80" stroke="currentColor" strokeWidth="1"/>
          <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="1"/>
        </svg>
      </div>

      <Card className="w-full max-w-md animate-scale-in relative z-10">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4 animate-bounce" style={{ animationDuration: "3s" }}>
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-orange-500 text-primary-foreground shadow-lg">
              <BookOpen className="h-7 w-7" />
            </div>
          </div>
          <CardTitle className="text-3xl animate-slide-down">LibraryHub Admin</CardTitle>
          <p className="text-sm text-muted-foreground mt-2 animate-slide-down" style={{ animationDelay: "0.1s" }}>Secure Access Portal</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                data-testid="input-login-username"
                className="mt-1"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-login-password"
                className="mt-1"
              />
            </div>
            <Button
              type="submit"
              className="w-full animate-slide-up"
              disabled={isLoading}
              data-testid="button-login"
              style={{ animationDelay: "0.4s" }}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
