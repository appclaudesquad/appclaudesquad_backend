import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import {
    Globe, Activity, Cpu, Zap, Play, Pause, RotateCw, Terminal, Shield,
    ArrowRight, Users, Cloud
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from "react";
import { toast } from "sonner";

const trafficData = [
    { time: '00:00', uv: 4000, pv: 2400 },
    { time: '04:00', uv: 3000, pv: 1398 },
    { time: '08:00', uv: 2000, pv: 9800 },
    { time: '12:00', uv: 2780, pv: 3908 },
    { time: '16:00', uv: 1890, pv: 4800 },
    { time: '20:00', uv: 2390, pv: 3800 },
    { time: '24:00', uv: 3490, pv: 4300 },
];

export const Overview = ({ onNavigate }: { onNavigate?: (tab: string) => void }) => {
    const [activeRegion, setActiveRegion] = useState("US-East");
    const [activeTimeRange, setActiveTimeRange] = useState("7D");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleQuickAction = (action: string) => {
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
            loading: `Executing: ${action}...`,
            success: `${action} complete`,
            error: 'Failed to execute',
        });
    };

    return (
        <div className="grid grid-cols-12 gap-6 animate-in fade-in duration-700 slide-in-from-bottom-4">

            {/* KPI Row */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
                {[
                    { label: "Total Nodes", val: "1,240", sub: "+12% mo", icon: ServerIcon, color: "text-blue-400" },
                    { label: "Active Users", val: "84.3k", sub: "+5.4% wk", icon: Users, color: "text-purple-400" },
                    { label: "System Load", val: "42%", sub: "-2% avg", icon: Cpu, color: "text-green-400" },
                    { label: "Global Latency", val: "24ms", sub: "optimal", icon: Activity, color: "text-yellow-400" },
                ].map((stat, i) => (
                    <GlassCard key={i} className="p-4 flex items-center justify-between" hover>
                        <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                            <p className="text-2xl font-mono font-bold mt-1 text-white">{stat.val}</p>
                            <p className={cn("text-[10px]", stat.color)}>{stat.sub}</p>
                        </div>
                        <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                            <stat.icon className="w-5 h-5" />
                        </div>
                    </GlassCard>
                ))}
            </div>

            {/* Visualizer (Left - Span 8) */}
            <div className="col-span-12 xl:col-span-8 space-y-6">
                {/* Globe Card */}
                <GlassCard className="h-[480px] relative overflow-hidden flex flex-col group border-primary/20" hover glow="cyan">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />

                    <div className="flex justify-between items-start z-10 relative">
                        <div>
                            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                                <Globe className="w-5 h-5 text-cyan-400 animate-spin-slow" /> Global Infrastructure
                            </h3>
                            <p className="text-sm text-cyan-200/50">Real-time node distribution & telemetry</p>
                        </div>
                        <div className="flex gap-2">
                            {["US-East", "EU-West", "AP-South"].map(region => (
                                <button
                                    key={region}
                                    onClick={() => setActiveRegion(region)}
                                    className={cn(
                                        "px-3 py-1 rounded-full text-xs font-medium transition-all border",
                                        activeRegion === region
                                            ? "bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                                            : "bg-black/20 border-white/10 text-muted-foreground hover:bg-white/10"
                                    )}
                                >
                                    {region}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Animated Globe Container */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none perspective-[1000px]">
                        <div className="relative w-80 h-80 preserve-3d animate-[float_6s_ease-in-out_infinite]">
                            {/* Inner Core */}
                            <div className="absolute inset-0 m-auto w-40 h-40 rounded-full bg-cyan-500/10 blur-xl animate-pulse" />

                            {/* Rings */}
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="absolute inset-0 border border-cyan-500/30 rounded-full"
                                    style={{
                                        "--tw-rotate-x": `${60 + i * 15}deg`,
                                        transform: `rotateX(${60 + i * 15}deg) rotateY(${i * 25}deg)`,
                                        animation: `rotate-globe ${15 + i * 5}s linear infinite`,
                                        boxShadow: '0 0 10px rgba(6,182,212,0.2)'
                                    } as React.CSSProperties}
                                />
                            ))}
                            {/* Particles */}
                            {[...Array(12)].map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_#fff]"
                                    style={{
                                        top: '50%', left: '50%',
                                        transform: `rotate(${i * 30}deg) translate(140px) rotate(-${i * 30}deg)`,
                                        animation: `pulse-glow ${1 + i * 0.2}s infinite`
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Stats Overlay Bottom */}
                    <div className="mt-auto grid grid-cols-3 gap-4 relative z-10 glass-strong rounded-xl p-4 border border-white/5 mx-4 mb-2">
                        <div className="text-center md:text-left">
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Active Nodes</p>
                            <p className="text-xl md:text-2xl font-mono text-white mt-1">1,204 <span className="text-xs text-green-400 font-sans">●</span></p>
                        </div>
                        <div className="text-center md:text-left border-l border-white/10 pl-4">
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Total Bandwidth</p>
                            <p className="text-xl md:text-2xl font-mono text-cyan-400 mt-1">4.2 TB/s</p>
                        </div>
                        <div className="text-center md:text-left border-l border-white/10 pl-4">
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Latency</p>
                            <div className="flex items-center gap-2 justify-center md:justify-start">
                                <p className="text-xl md:text-2xl font-mono text-green-400 mt-1">12ms</p>
                                <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Traffic Chart */}
                <GlassCard className="h-[320px] flex flex-col border-white/5" hover>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Activity className="w-4 h-4 text-purple-400" /> Traffic Analysis
                        </h3>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setActiveTimeRange("7D")}
                                className={cn(
                                    "px-2 py-1 text-xs rounded transition-colors",
                                    activeTimeRange === "7D" ? "bg-white/10 text-white" : "bg-transparent text-muted-foreground hover:text-white"
                                )}
                            >
                                7D
                            </button>
                            <button
                                onClick={() => setActiveTimeRange("30D")}
                                className={cn(
                                    "px-2 py-1 text-xs rounded transition-colors",
                                    activeTimeRange === "30D" ? "bg-white/10 text-white" : "bg-transparent text-muted-foreground hover:text-white"
                                )}
                            >
                                30D
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trafficData}>
                                <defs>
                                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis dataKey="time" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} tickMargin={10} />
                                <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                                <Tooltip
                                    cursor={{ stroke: '#a855f7', strokeWidth: 1 }}
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#a855f7' }}
                                />
                                <Area type="monotone" dataKey="uv" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorUv)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>

            {/* Sidebar Widgets (Right - Span 4) */}
            <div className="col-span-12 xl:col-span-4 space-y-6">
                {/* System Health */}
                <GlassCard className="space-y-6 border-white/5">
                    <div className="flex items-center justify-between pb-4 border-b border-white/5">
                        <h3 className="font-semibold flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-blue-400" /> System Health
                        </h3>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] text-muted-foreground uppercase">Live</span>
                            <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse" />
                        </div>
                    </div>

                    {/* Custom Progress Bars */}
                    <div className="space-y-5">
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-400">CPU Usage (Cluster A)</span>
                                <span className="text-white font-mono">78%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-600 to-blue-400 w-[78%] rounded-full relative shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                                    <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-400">Memory Allocation</span>
                                <span className="text-white font-mono">42%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 w-[42%] rounded-full relative shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-gray-400">GPU Temperature</span>
                                <span className="text-orange-400 font-mono">67°C</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-orange-600 to-orange-400 w-[67%] rounded-full relative shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Action Center */}
                <GlassCard className="border-white/5">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400" /> Quick Actions
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { icon: Play, label: "Deploy", color: "text-green-400", hover: "hover:bg-green-500/10 hover:border-green-500/30" },
                            { icon: Pause, label: "Stop Node", color: "text-red-400", hover: "hover:bg-red-500/10 hover:border-red-500/30" },
                            { icon: RotateCw, label: "Restart", color: "text-blue-400", hover: "hover:bg-blue-500/10 hover:border-blue-500/30" },
                            { icon: Terminal, label: "Console", color: "text-purple-400", hover: "hover:bg-purple-500/10 hover:border-purple-500/30" },
                        ].map((action, i) => (
                            <button
                                key={i}
                                onClick={() => handleQuickAction(action.label)}
                                className={cn(
                                    "flex flex-col items-center justify-center p-3 rounded-lg bg-black/20 border border-white/5 transition-all group",
                                    action.hover
                                )}>
                                <action.icon className={cn("w-5 h-5 mb-2 transition-transform group-hover:scale-110", action.color)} />
                                <span className="text-xs font-medium text-muted-foreground group-hover:text-white transition-colors">{action.label}</span>
                            </button>
                        ))}
                    </div>
                </GlassCard>

                {/* Security Log Snippet */}
                <GlassCard className="flex flex-col border-white/5 relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-4 relative z-10">
                        <h3 className="font-semibold flex items-center gap-2">
                            <Shield className="w-4 h-4 text-red-400" /> Security Alert
                        </h3>
                        <div onClick={() => onNavigate?.('logs')} className="cursor-pointer text-xs text-muted-foreground hover:text-white flex items-center gap-1 transition-colors">
                            View Logs <ArrowRight className="w-3 h-3" />
                        </div>
                    </div>

                    <div className="p-3 bg-red-500/5 border border-red-500/20 rounded-lg relative z-10">
                        <div className="flex items-start gap-3">
                            <div className="mt-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                            <div>
                                <p className="text-sm font-medium text-white">Unusual Traffic Detected</p>
                                <p className="text-xs text-red-200/70 mt-1">High volume of requests from unknown IP range (192.168.x.x).</p>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-500/10 rounded-full blur-2xl group-hover:bg-red-500/20 transition-colors pointer-events-none" />
                </GlassCard>
            </div>
        </div>
    );
};

// Helper Icon
const ServerIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="8" x="2" y="2" rx="2" ry="2" /><rect width="20" height="8" x="2" y="14" rx="2" ry="2" /><line x1="6" x2="6.01" y1="6" y2="6" /><line x1="6" x2="6.01" y1="18" y2="18" /></svg>
)
