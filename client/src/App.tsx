import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import Login from "@/pages/login";
import Landing from "@/pages/landing";
import Enroll from "@/pages/enroll";
import Dashboard from "@/pages/dashboard";
import RenewalReminders from "@/pages/renewal-reminders";
import AboutUs from "@/pages/about-us";
import NotFound from "@/pages/not-found";

function Router() {
  const isAuth = localStorage.getItem("libraryOwnerAuth");

  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/enroll" component={Enroll} />
      <Route
        path="/"
        component={() => (isAuth ? <Landing /> : <Login />)}
      />
      <Route
        path="/dashboard"
        component={() => (isAuth ? <Dashboard /> : <Login />)}
      />
      <Route
        path="/renewal-reminders"
        component={() => (isAuth ? <RenewalReminders /> : <Login />)}
      />
      <Route
        path="/about-us"
        component={() => (isAuth ? <AboutUs /> : <Login />)}
      />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout() {
  const [location] = useLocation();
  const isAuth = localStorage.getItem("libraryOwnerAuth");
  const showSidebar = isAuth && location !== "/enroll" && location !== "/login";
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  if (!showSidebar) {
    return <Router />;
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b bg-background shrink-0">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-8">
            <div className="mx-auto max-w-7xl">
              <Router />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppLayout />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
