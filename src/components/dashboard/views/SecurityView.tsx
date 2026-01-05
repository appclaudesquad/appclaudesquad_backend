import { GlassCard } from "@/components/ui/GlassCard";
import { Shield, Lock, AlertTriangle, Globe, Fingerprint, Scan, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const initialVulns = [
    { id: 1, risk: "Critical", name: "SQL Injection blocked", source: "192.168.4.1", time: "2m ago" },
    { id: 2, risk: "Medium", name: "Outdated SSH protocol", source: "Node-EU-3", time: "15m ago" },
    { id: 3, risk: "Low", name: "Suspicious port scan", source: "External IP", time: "1h ago" },
    { id: 4, risk: "Low", name: "Failed login attempt", source: "User-892", time: "2h ago" },
];

export const SecurityView = () => {
    const [activeTab, setActiveTab] = useState("live");
    const [vulns, setVulns] = useState(initialVulns);
    const [lockdown, setLockdown] = useState(false);
    const [scanning, setScanning] = useState(true);

    const toggleLockdown = () => {
        const newState = !lockdown;
        setLockdown(newState);
        if (newState) {
            // Simulated lockdown effect
            document.body.style.setProperty("--primary", "0 100% 50%"); // Turn theme red (hacky but effective for demo)
            toast.error("SYSTEM LOCKDOWN INITIATED", { description: "All external connections severed." });
        } else {
            document.body.style.removeProperty("--primary");
            toast.success("Lockdown Lifted", { description: "Normal operations resumed." });
        }
    };

    const handleScan = () => {
        setScanning(true);
        setTimeout(() => setScanning(false), 3000);
    };

    const [threats, setThreats] = useState([...Array(8)].map((_, i) => ({ id: i, top: Math.random() * 80 + 10, left: Math.random() * 80 + 10 })));

    const handleBlockThreat = (id: number) => {
        setThreats(prev => prev.filter(t => t.id !== id));
        toast.success("Threat Eliminated", { description: `Vector ${id} neutralized.` });
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Shield className="w-6 h-6 text-blue-400" /> Security Command Center
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">Real-time threat monitoring and response</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className={cn(
                        "px-4 py-2 border rounded-lg text-xs font-mono flex items-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.2)] transition-colors",
                        lockdown ? "bg-red-500/10 border-red-500/20 text-red-400 shadow-red-500/20" : "bg-green-500/10 border-green-500/20 text-green-400"
                    )}>
                        <Lock className={cn("w-3 h-3", lockdown && "animate-pulse")} />
                        {lockdown ? "LOCKDOWN ACTIVE" : "SYSTEM SECURE"}
                    </div>
                    <button
                        onClick={toggleLockdown}
                        className={cn(
                            "p-2 rounded-lg border transition-colors",
                            lockdown ? "bg-red-500 text-white border-red-500 hover:bg-red-600" : "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20"
                        )}
                        title="Lockdown Mode"
                    >
                        <Zap className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Threat Map */}
                <GlassCard className="col-span-1 lg:col-span-2 h-[500px] flex flex-col relative overflow-hidden bg-black/40 border-blue-500/20 group">

                    {/* Map UI Overlay */}
                    <div className="absolute top-4 left-4 z-20">
                        <div className="flex gap-2 mb-2">
                            {['live', 'historic', 'heatmap'].map(mode => (
                                <button
                                    key={mode}
                                    onClick={() => setActiveTab(mode)}
                                    className={cn(
                                        "px-3 py-1 rounded-full text-xs font-medium border transition-all uppercase tracking-wider",
                                        activeTab === mode
                                            ? "bg-blue-500/20 border-blue-500 text-blue-400"
                                            : "bg-black/40 border-white/10 text-muted-foreground hover:bg-white/10"
                                    )}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>
                        <h3 className="text-lg font-semibold flex items-center gap-2 text-white/90">
                            <Globe className="w-4 h-4 text-blue-500 animate-pulse" /> Global Threat Vector
                        </h3>
                    </div>

                    <div className="absolute bottom-4 left-4 z-20 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                            Active Intrusion Attempt (Block-level 4)
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                            Secure Traffic Tunnel
                        </div>
                    </div>

                    {/* Fake Map Layout / Visualization */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Placeholder for map - using a grid based innovative design instead of SVG map for now to look 'cyber' */}
                        <div className="w-full h-full relative perspective-[1000px] overflow-hidden">
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [transform:rotateX(60deg)_scale(2)] opacity-30 animate-[grid-move_20s_linear_infinite]" />

                            {/* Central Core */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-blue-500/30 flex items-center justify-center">
                                <div className="w-24 h-24 rounded-full border border-blue-500/50 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                                    <div className="w-full h-full border-t border-blue-400 rounded-full" />
                                </div>
                                <Shield className="absolute w-8 h-8 text-blue-400" />
                            </div>

                            {/* Animated Pings representing attacks */}
                            {threats.map((threat) => (
                                <button
                                    key={threat.id}
                                    onClick={() => handleBlockThreat(threat.id)}
                                    className="absolute w-20 h-20 flex items-center justify-center group cursor-crosshair focus:outline-none"
                                    style={{
                                        top: `${threat.top}%`,
                                        left: `${threat.left}%`,
                                        animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`
                                    }}
                                >
                                    <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-ping absolute group-hover:scale-150 transition-transform" />
                                    <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-red-500/50 to-transparent rotate-45 transform origin-bottom absolute group-hover:bg-red-400" />
                                    <span className="opacity-0 group-hover:opacity-100 absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] bg-red-500/90 text-white px-1.5 rounded">BLOCK</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </GlassCard>

                {/* Right Column Metrics */}
                <div className="space-y-6 flex flex-col h-[500px]">
                    {/* Auth Status */}
                    <GlassCard className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                <Fingerprint className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">Biometric Auth</p>
                                <p className="text-xs text-green-400">Active • 99.9% Success</p>
                            </div>
                        </div>
                        <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                    </GlassCard>

                    {/* Vulnerability Feed */}
                    <GlassCard className="flex-1 flex flex-col min-h-0">
                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-yellow-400" /> Live Feed
                        </h3>
                        <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                            {vulns.map((vuln) => (
                                <div key={vuln.id} className="p-3 bg-black/20 rounded border border-white/5 flex flex-col gap-1 hover:bg-white/5 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-center">
                                        <span className={cn(
                                            "text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider",
                                            vuln.risk === "Critical" ? "bg-red-500/20 text-red-500" :
                                                vuln.risk === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                                    "bg-blue-500/20 text-blue-400"
                                        )}>{vuln.risk}</span>
                                        <span className="text-[10px] text-muted-foreground">{vuln.time}</span>
                                    </div>
                                    <span className="text-sm font-medium text-white/90 group-hover:text-primary transition-colors">{vuln.name}</span>
                                    <span className="text-xs text-muted-foreground font-mono">{vuln.source}</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Network Scan */}
                    <GlassCard className="p-4 cursor-pointer hover:bg-white/5 transition-colors" onClick={!scanning ? handleScan : undefined}>
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-sm font-medium flex items-center gap-2">
                                <Scan className={cn("w-4 h-4 text-primary", scanning && "animate-spin-slow")} /> Automated Sweep
                            </h3>
                            <span className={cn("text-xs text-primary", scanning ? "animate-pulse" : "opacity-0 group-hover:opacity-100")}>{scanning ? "Scanning..." : "Click to Scan"}</span>
                        </div>
                        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                            <div className={cn("h-full bg-primary rounded-full transition-all duration-1000", scanning ? "w-[65%] animate-[loading_2s_ease-in-out_infinite]" : "w-0")} />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-2 text-right">{scanning ? "Checking port 443/8080" : "Last scan: Just now"}</p>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};
