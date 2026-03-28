import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Registration } from "@/components/sections/Registration";
import { VisitorDashboard } from "@/components/sections/VisitorDashboard";
import { RoutePlanner } from "@/components/sections/RoutePlanner";
import { Attractions } from "@/components/sections/Attractions";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Registration />
        <VisitorDashboard />
        <RoutePlanner />
        <Attractions />
      </main>
      <footer className="bg-card border-t border-border py-8 text-center text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 ParkPilot Systems. All systems operational.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Connection Secure</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
