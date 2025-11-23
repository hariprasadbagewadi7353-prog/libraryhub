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
    <Sidebar className="border-r shadow-lg">
      <SidebarHeader className="border-b p-4 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-md">
            <Library className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight">LibraryHub</h2>
            <p className="text-xs text-muted-foreground font-medium">Management</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="py-4">
        {isAuth && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Navigation
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-2">
                {menuItems.map((item) => {
                  const isActive = location === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={`relative transition-all ${
                          isActive 
                            ? "bg-primary/10 text-primary font-semibold" 
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                        data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Link href={item.url} className="flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all hover-elevate">
                          <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : ""}`} />
                          <span className="font-medium">{item.title}</span>
                          {isActive && (
                            <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary rounded-full" />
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
        <div className="p-4 border-t bg-muted/30">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all hover-elevate"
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
