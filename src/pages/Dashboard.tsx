import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NeuralBackground } from "@/components/backgrounds/NeuralBackground";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Server, Brain, Shield, Search, Hexagon, Activity,
  Users, Zap, Menu, X, Terminal, LogOut
} from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

import { Overview } from "@/components/dashboard/views/Overview";
import { NodesView } from "@/components/dashboard/views/NodesView";
import { NeuralNetsView } from "@/components/dashboard/views/NeuralNetsView";
import { SecurityView } from "@/components/dashboard/views/SecurityView";
import { AnalyticsView } from "@/components/dashboard/views/AnalyticsView";
import { LogsView } from "@/components/dashboard/views/LogsView";

const navItems = [
  { id: "overview", icon: LayoutDashboard, label: "Overview" },
  { id: "nodes", icon: Server, label: "Nodes" },
  { id: "neural", icon: Brain, label: "Neural Nets" },
  { id: "security", icon: Shield, label: "Security" },
  { id: "analytics", icon: Activity, label: "Analytics" },
  { id: "logs", icon: Terminal, label: "Logs" },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [notificationCounts, setNotificationCounts] = useState<{ [key: string]: number }>({ logs: 3, security: 1 });
  const navigate = useNavigate();

  // Simulate incoming notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setNotificationCounts(prev => ({
          ...prev,
          logs: (prev.logs || 0) + (Math.random() > 0.5 ? 1 : 0),
          security: (prev.security || 0) + (Math.random() > 0.8 ? 1 : 0)
        }));
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/signin");
  };

  const user = auth.currentUser;

  // Keep mobile sidebar closed state by default on small screens? dynamic check not needed for MVP

  return (
    <div className="min-h-screen relative bg-background flex overflow-hidden">
      <NeuralBackground />

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:relative z-30 h-screen glass-strong border-r border-border/50 transition-all duration-300 flex flex-col backdrop-blur-md",
        sidebarOpen ? "w-72" : "w-0 lg:w-20 opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto"
        // Tweaked w-0 for mobile hide
      )}>
        {/* Logo */}
        <div className="p-6 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-20 h-20 flex items-center justify-center shrink-0">
              <img src="/logo.png" alt="App Cloud Squad" className="w-full h-full object-contain" />
            </div>
            {sidebarOpen && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-display font-bold text-lg tracking-tight text-foreground whitespace-nowrap">AppCloud</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest whitespace-nowrap">Squad</span>
              </div>
            )}
          </div>
          {/* Mobile close button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className={cn(
              "lg:hidden p-2 rounded-md hover:bg-white/10 text-muted-foreground hover:text-white transition-colors",
              !sidebarOpen && "hidden"
            )}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                // Clear notification on click
                if (item.id === 'logs' || item.id === 'security') {
                  setNotificationCounts(prev => ({ ...prev, [item.id]: 0 }));
                }
                if (window.innerWidth < 1024) setSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 group whitespace-nowrap relative",
                activeTab === item.id
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground hover:border-white/10 border border-transparent"
              )}
            >
              <div className="relative">
                <item.icon className={cn("w-5 h-5 shrink-0 transition-transform group-hover:scale-110", activeTab === item.id && "animate-pulse")} />
                {/* Notification Dot for collapsed state */}
                {!sidebarOpen && notificationCounts[item.id as keyof typeof notificationCounts] > 0 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-black animate-pulse" />
                )}
              </div>

              {sidebarOpen && (
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium">{item.label}</span>
                  {notificationCounts[item.id as keyof typeof notificationCounts] > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold border border-red-500/30 animate-in zoom-in">
                      {notificationCounts[item.id as keyof typeof notificationCounts] > 99 ? '99+' : notificationCounts[item.id as keyof typeof notificationCounts]}
                    </span>
                  )}
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-border/50 bg-white/5 flex flex-col gap-4">
          <div className={`flex items-center gap-3 ${!sidebarOpen && "justify-center"}`}>
            <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-accent" />
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-foreground truncate">{user?.displayName || "Admin User"}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email || "admin@appcloud.com"}</p>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-3 rounded-lg transition-all duration-300 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20",
              sidebarOpen ? "w-full px-4 py-2" : "w-10 h-10 justify-center p-0 mx-auto"
            )}
            title="Sign Out"
          >
            <LogOut className={cn("w-5 h-5 shrink-0 transition-transform group-hover:scale-110")} />
            {sidebarOpen && <span className="font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 flex flex-col">
        {/* Mobile Header / Top Bar */}
        <header className="p-6 lg:p-10 pb-0 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {sidebarOpen ? <Menu className="w-6 h-6 lg:hidden" /> : <Menu className="w-6 h-6" />}
            </button>
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">
                {navItems.find(i => i.id === activeTab)?.label}
              </h1>
              {activeTab === 'overview' && (
                <p className="text-muted-foreground mt-1 text-sm">System Status: <span className="text-green-400 font-mono">OPTIMAL</span></p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search nodes, logs, AI models..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:bg-white/10 focus:border-primary/50 focus:outline-none transition-all text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <button className="p-2.5 rounded-lg bg-black/20 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-all group shrink-0">
              <Hexagon className="w-5 h-5 text-primary group-hover:rotate-90 transition-transform duration-500" />
            </button>
          </div>
        </header>

        <div className="p-6 lg:p-10 flex-1 overflow-y-auto">
          {activeTab === 'overview' && <Overview onNavigate={setActiveTab} />}
          {activeTab === 'nodes' && <NodesView />}
          {activeTab === 'neural' && <NeuralNetsView />}
          {activeTab === 'security' && <SecurityView />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'logs' && <LogsView />}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
