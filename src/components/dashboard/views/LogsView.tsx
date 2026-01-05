import { GlassCard } from "@/components/ui/GlassCard";
import { Terminal, Download, Trash2, Filter, Search, PlayCircle, XCircle, AlertCircle, CheckCircle2 } from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

const initialLogs = [
    { id: 1, timestamp: "2024-05-20 10:24:05.123", level: "ERROR", service: "auth-service", message: "Failed to validate token: Signature invalid" },
    { id: 2, timestamp: "2024-05-20 10:24:04.887", level: "INFO", service: "gateway", message: "Inbound request from 192.168.1.55 POST /api/v1/login" },
    { id: 3, timestamp: "2024-05-20 10:23:55.230", level: "WARN", service: "db-cluster", message: "Query execution time exceeded threshold (450ms)" },
    { id: 4, timestamp: "2024-05-20 10:23:42.112", level: "INFO", service: "auto-scaler", message: "Scaling up group 'gpu-cluster-a' +1 node" },
    { id: 5, timestamp: "2024-05-20 10:23:15.556", level: "DEBUG", service: "node-agent", message: "Heartbeat received from node-8472" },
    { id: 6, timestamp: "2024-05-20 10:22:50.001", level: "INFO", service: "cron", message: "Backup job 'daily-snapshot' started" },
    { id: 7, timestamp: "2024-05-20 10:22:12.334", level: "INFO", service: "api-service", message: "Rate limit warnings emitted for user tenant-44" },
    { id: 8, timestamp: "2024-05-20 10:21:45.999", level: "ERROR", service: "payment-gateway", message: "Connection timeout to provider (attempt 3/3)" },
    { id: 9, timestamp: "2024-05-20 10:21:00.101", level: "INFO", service: "auth-service", message: "User logout: admin@appcloud.com" },
    { id: 10, timestamp: "2024-05-20 10:20:15.222", level: "INFO", service: "db-cluster", message: "Backup completed successfully (2.4GB)" },
];

export const LogsView = () => {
    const [filter, setFilter] = useState("");
    const [levelFilter, setLevelFilter] = useState<string | null>(null);
    const [logs, setLogs] = useState(initialLogs);

    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const matchesText = log.message.toLowerCase().includes(filter.toLowerCase()) ||
                log.service.toLowerCase().includes(filter.toLowerCase());
            const matchesLevel = levelFilter ? log.level === levelFilter : true;
            return matchesText && matchesLevel;
        });
    }, [filter, levelFilter, logs]);

    const clearLogs = () => setLogs([]);

    const downloadLogs = () => {
        const element = document.createElement("a");
        const file = new Blob([JSON.stringify(logs, null, 2)], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "system_logs.json";
        document.body.appendChild(element);
        element.click();
    };

    return (
        <div className="space-y-4 h-[calc(100vh-140px)] flex flex-col animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-gray-400" /> System Logs
                </h2>
                <div className="flex gap-2">
                    <button
                        onClick={downloadLogs}
                        className="p-2 hover:bg-white/5 rounded transition-colors text-muted-foreground hover:text-primary border border-transparent hover:border-white/10" title="Export JSON">
                        <Download className="w-4 h-4" />
                    </button>
                    <button
                        onClick={clearLogs}
                        className="p-2 hover:bg-white/5 rounded transition-colors text-muted-foreground hover:text-red-400 border border-transparent hover:border-white/10" title="Clear Buffer">
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search logs by service or message..."
                        className="w-full bg-black/20 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-muted-foreground/50"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>

                <div className="flex gap-2 bg-black/20 p-1 rounded-lg border border-white/10 overflow-x-auto">
                    {['ALL', 'INFO', 'WARN', 'ERROR', 'DEBUG'].map((lvl) => (
                        <button
                            key={lvl}
                            onClick={() => setLevelFilter(lvl === 'ALL' ? null : lvl)}
                            className={cn(
                                "px-3 py-1.5 rounded text-xs font-medium transition-all whitespace-nowrap",
                                (lvl === 'ALL' && !levelFilter) || levelFilter === lvl
                                    ? "bg-white/10 text-white shadow-sm"
                                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                        >
                            {lvl}
                        </button>
                    ))}
                </div>
            </div>

            <GlassCard className="flex-1 overflow-hidden p-0 bg-black/80 font-mono text-sm border-white/10 flex flex-col shadow-inner">
                <div className="flex border-b border-white/10 bg-white/5 p-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                    <div className="w-48 hidden md:block">Timestamp</div>
                    <div className="w-20">Level</div>
                    <div className="w-32 hidden sm:block">Service</div>
                    <div className="flex-1">Message</div>
                </div>
                <div className="overflow-y-auto p-2 space-y-1 flex-1 custom-scrollbar">
                    {filteredLogs.map((log) => (
                        <div key={log.id} className="flex items-start p-2 hover:bg-white/5 rounded cursor-pointer group transition-colors border-l-2 border-transparent hover:border-primary/50">
                            <div className="w-48 text-muted-foreground shrink-0 text-xs hidden md:block opacity-70 group-hover:opacity-100 transition-opacity">{log.timestamp.split(' ')[1]} <span className="text-[10px] opacity-50">{log.timestamp.split(' ')[0]}</span></div>
                            <div className="w-20 shrink-0 flex items-center gap-1.5">
                                {log.level === "ERROR" && <XCircle className="w-3 h-3 text-red-500" />}
                                {log.level === "WARN" && <AlertCircle className="w-3 h-3 text-yellow-500" />}
                                {log.level === "INFO" && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                                {log.level === "DEBUG" && <PlayCircle className="w-3 h-3 text-blue-500" />}
                                <span className={cn(
                                    "font-bold text-xs",
                                    log.level === "ERROR" ? "text-red-500" :
                                        log.level === "WARN" ? "text-yellow-500" :
                                            log.level === "DEBUG" ? "text-blue-500" :
                                                "text-green-500"
                                )}>{log.level}</span>
                            </div>
                            <div className="w-32 text-indigo-400 shrink-0 text-xs font-medium hidden sm:block">{log.service}</div>
                            <div className="flex-1 text-gray-300 break-all leading-relaxed opacity-90 group-hover:opacity-100">{log.message}</div>
                        </div>
                    ))}
                    {filteredLogs.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-2">
                            <Search className="w-8 h-8 opacity-20" />
                            <p>No logs found matching your criteria</p>
                        </div>
                    )}
                </div>
            </GlassCard>
        </div>
    );
};
