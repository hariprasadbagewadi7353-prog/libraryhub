import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Library } from "lucide-react";

export function AppHeader() {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-background shrink-0 gap-4">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Library className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">LibraryHub</h1>
            <p className="text-xs text-muted-foreground">Student Management</p>
          </div>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );
}
