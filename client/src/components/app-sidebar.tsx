import { Link, useLocation } from "wouter";
import {
  BookOpen,
  Users,
  CreditCard,
  LayoutDashboard,
  Library,
  Bell,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Students",
    url: "/enroll",
    icon: Users,
  },
  {
    title: "Renewal",
    url: "/renewal-reminders",
    icon: Bell,
  },
  {
    title: "About Us",
    url: "/about-us",
    icon: BookOpen,
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const isAuth = localStorage.getItem("libraryOwnerAuth");

  const handleLogout = () => {
    localStorage.removeItem("libraryOwnerAuth");
    window.location.href = "/login";
  };

  return (
    <Sidebar className="border-r-0 bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95 shadow-xl">
      <SidebarHeader className="border-b border-sidebar-border/40 px-4 py-6 bg-gradient-to-b from-primary/15 via-primary/5 to-transparent">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground shadow-lg">
              <Library className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tighter bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">LibraryHub</h2>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Management System</p>
            </div>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="py-6 px-2">
        {isAuth && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 py-3 text-xs font-bold text-muted-foreground/70 uppercase tracking-widest mb-2">
              ✨ Navigation
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-3">
                {menuItems.map((item) => {
                  const isActive = location === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={`relative px-0 transition-all duration-300 ${
                          isActive 
                            ? "bg-gradient-to-r from-primary/20 via-primary/10 to-transparent text-primary font-bold shadow-md" 
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                        data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Link 
                          href={item.url} 
                          className={`flex items-center gap-4 px-4 py-3 mx-2 rounded-xl transition-all duration-300 ${
                            isActive
                              ? "bg-gradient-to-r from-primary/15 to-secondary/10 shadow-sm border-l-4 border-primary"
                              : "hover:bg-sidebar-accent/20 border-l-4 border-transparent"
                          }`}
                        >
                          <div className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300 ${
                            isActive
                              ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-md scale-110"
                              : "bg-muted/40 text-muted-foreground group-hover:bg-primary/20"
                          }`}>
                            <item.icon className="h-5 w-5" />
                          </div>
                          <span className="font-semibold flex-1">{item.title}</span>
                          {isActive && (
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      {isAuth && (
        <div className="p-4 border-t border-sidebar-border/40 bg-gradient-to-b from-transparent to-sidebar/50 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 w-full px-4 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-destructive/20 to-destructive/10 text-destructive hover:from-destructive/30 hover:to-destructive/20 transition-all duration-300 hover-elevate border border-destructive/20 hover:border-destructive/40 shadow-sm"
            data-testid="button-logout"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </Sidebar>
  );
}
