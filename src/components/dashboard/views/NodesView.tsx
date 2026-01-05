import { GlassCard } from "@/components/ui/GlassCard";
import { Server, Activity, MoreVertical, Cpu, Globe, Zap, Power, RotateCw, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const initialNodes = [
    { id: "NODE-8472", location: "US-East (N. Virginia)", status: "online", load: 78, memory: 45, type: "GPU Cluster A100", uptime: "14d 2h" },
    { id: "NODE-3921", location: "EU-West (Ireland)", status: "online", load: 42, memory: 30, type: "CPU Cluster v4", uptime: "5d 12h" },
    { id: "NODE-1193", location: "AP-South (Mumbai)", status: "warning", load: 92, memory: 88, type: "Inference Edge", uptime: "1d 6h" },
    { id: "NODE-9932", location: "US-West (Oregon)", status: "online", load: 24, memory: 15, type: "GPU Cluster H100", uptime: "28d 4h" },
    { id: "NODE-7728", location: "CA-Central (Montreal)", status: "maintenance", load: 0, memory: 0, type: "Storage Node", uptime: "0h 0m" },
    { id: "NODE-4821", location: "EU-Central (Frankfurt)", status: "online", load: 65, memory: 50, type: "CPU Cluster v4", uptime: "12h 45m" },
    { id: "NODE-2281", location: "SA-East (São Paulo)", status: "online", load: 33, memory: 28, type: "Edge Cache", uptime: "9d 1h" },
    { id: "NODE-9311", location: "AP-Northeast (Tokyo)", status: "online", load: 55, memory: 42, type: "GPU Cluster A100", uptime: "3d 8h" },
];

export const NodesView = () => {
    const [nodes, setNodes] = useState(() => {
        const saved = localStorage.getItem("aether-nodes");
        return saved ? JSON.parse(saved) : initialNodes;
    });

    // Save structural changes (add/remove)
    useEffect(() => {
        localStorage.setItem("aether-nodes", JSON.stringify(nodes));
    }, [nodes.length]); // Only save when nodes are added/removed to avoid thrashing storage with random load updates

    // Simulate real-time updates for load/memory only
    useEffect(() => {
        const interval = setInterval(() => {
            setNodes((currentNodes: any[]) =>
                currentNodes.map(node => {
                    if (node.status === "maintenance") return node;

                    // Random fluctuation
                    const loadChange = Math.random() * 10 - 5;
                    const newLoad = Math.max(0, Math.min(100, node.load + loadChange));

                    // Occasionally fluctuate memory too
                    const memChange = Math.random() * 6 - 3;
                    const newMem = Math.max(10, Math.min(95, node.memory + memChange));

                    let status = node.status;
                    if (newLoad > 90) status = "warning";
                    else if (newLoad < 90 && node.status === "warning") status = "online";

                    return {
                        ...node,
                        load: Math.round(newLoad),
                        memory: Math.round(newMem),
                        status
                    };
                })
            );
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const handleAction = (id: string, action: string) => {
        if (action === "restart") {
            // Restart simulation
            setNodes(nodes.map((n: any) => n.id === id ? { ...n, status: 'warning', load: 0 } : n));
            setTimeout(() => {
                setNodes((curr: any[]) => curr.map(n => n.id === id ? { ...n, status: 'online', load: Math.floor(Math.random() * 20) } : n));
            }, 3000);
        } else if (action === "shutdown") {
            // "Real" delete
            if (confirm(`Are you sure you want to terminate node ${id}? This action cannot be undone.`)) {
                const newNodes = nodes.filter((n: any) => n.id !== id);
                setNodes(newNodes);
                // Force immediate save for safety
                localStorage.setItem("aether-nodes", JSON.stringify(newNodes));
            }
        }
    };

    const provisionNode = () => {
        const id = `NODE-${Math.floor(Math.random() * 9000 + 1000)}`;
        const locations = ["US-East", "EU-West", "AP-North", "SA-East"];
        const types = ["GPU Cluster H100", "CPU Cluster v5", "Edge Inference", "Storage Pod"];

        const newNode = {
            id,
            location: locations[Math.floor(Math.random() * locations.length)],
            status: "online",
            load: 0,
            memory: 10,
            type: types[Math.floor(Math.random() * types.length)],
            uptime: "0d 0h"
        };

        const newNodes = [...nodes, newNode];
        setNodes(newNodes);
        localStorage.setItem("aether-nodes", JSON.stringify(newNodes));
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-0">
                <div>
                    <h2 className="text-2xl font-display font-semibold flex items-center gap-2 text-foreground">
                        <Server className="w-6 h-6 text-primary" /> Node Fleet
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">Manage global compute infrastructure</p>
                </div>

                <div className="flex gap-4 items-center">
                    <div className="flex gap-2">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs font-mono text-green-400">{nodes.filter((n: any) => n.status === "online").length} Online</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                            <span className="text-xs font-mono text-yellow-400">{nodes.filter((n: any) => n.status === "warning").length} Warning</span>
                        </div>
                    </div>

                    <button
                        onClick={provisionNode}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-black font-bold text-xs rounded-lg hover:bg-primary/90 transition-colors uppercase tracking-wider"
                    >
                        <Zap className="w-4 h-4 fill-black" /> Provision Node
                    </button>
                </div>
            </div>

            {nodes.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-20 border border-white/10 rounded-2xl bg-black/40 text-center">
                    <Server className="w-16 h-16 text-muted-foreground/20 mb-4" />
                    <h3 className="text-xl font-bold text-muted-foreground">No Nodes Active</h3>
                    <p className="text-sm text-muted-foreground/60 mb-6 max-w-sm">Your infrastructure fleet is currently empty. Provision a new node to get started.</p>
                    <button
                        onClick={provisionNode}
                        className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors"
                    >
                        Initialize First Node
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {nodes.map((node: any) => (
                        <GlassCard key={node.id} className="relative group overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300" hover>
                            {/* Background Gradient */}
                            <div className={cn(
                                "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500",
                                node.status === "online" ? "bg-gradient-to-br from-primary to-transparent" :
                                    node.status === "warning" ? "bg-gradient-to-br from-yellow-500 to-transparent" :
                                        "bg-gradient-to-br from-red-500 to-transparent"
                            )} />

                            {/* Top Status Bar */}
                            <div className="flex items-center justify-between mb-4 relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <div className={cn(
                                            "w-3 h-3 rounded-full",
                                            node.status === "online" ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]" :
                                                node.status === "warning" ? "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.6)] animate-pulse" :
                                                    "bg-red-500"
                                        )} />
                                        {node.status === "online" && <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />}
                                    </div>
                                    <div>
                                        <span className="font-mono text-sm font-bold text-foreground block">{node.id}</span>
                                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{node.status}</span>
                                    </div>
                                </div>

                                {/* Quick Actions Menu (Visible on Hover) */}
                                <div className="flex gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <button
                                        onClick={() => handleAction(node.id, 'restart')}
                                        className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-blue-400 transition-colors" title="Restart">
                                        <RotateCw className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        onClick={() => handleAction(node.id, 'shutdown')}
                                        className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-red-400 transition-colors" title="Shutdown">
                                        <Power className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Main Info */}
                            <div className="space-y-4 relative z-10">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-black/20 p-2 rounded-lg border border-white/5">
                                        <p className="text-[10px] text-muted-foreground mb-1">REGION</p>
                                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-300">
                                            <Globe className="w-3 h-3 text-primary" />
                                            {node.location.split(' ')[0]}
                                        </div>
                                    </div>
                                    <div className="bg-black/20 p-2 rounded-lg border border-white/5">
                                        <p className="text-[10px] text-muted-foreground mb-1">TYPE</p>
                                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-300">
                                            <Cpu className="w-3 h-3 text-accent" />
                                            {node.type.split(' ')[0]}
                                        </div>
                                    </div>
                                </div>

                                {/* Metrics */}
                                <div className="space-y-3 pt-2">
                                    <div className="space-y-1">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-muted-foreground">CPU Load</span>
                                            <span className={cn("font-mono", node.load > 80 ? "text-red-400" : "text-gray-300")}>{node.load}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                                            <div
                                                className={cn("h-full rounded-full transition-all duration-1000 relative overflow-hidden",
                                                    node.load > 90 ? "bg-red-500" : node.load > 70 ? "bg-yellow-500" : "bg-primary"
                                                )}
                                                style={{ width: `${node.load}%` }}
                                            >
                                                <div className="absolute inset-0 bg-white/20 animate-[shimmer_1s_infinite]" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-muted-foreground">Memory</span>
                                            <span className="font-mono text-gray-300">{node.memory}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-indigo-500 rounded-full relative overflow-hidden"
                                                style={{ width: `${node.memory}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-3 flex items-center gap-2 text-[10px] text-muted-foreground border-t border-white/5">
                                    <Activity className="w-3 h-3" />
                                    Uptime: <span className="text-gray-400 font-mono">{node.uptime}</span>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            )}
        </div>
    );
};
