import { GlassCard } from "@/components/ui/GlassCard";
import { Brain, Sparkles, Layers, Activity, Zap, GitBranch, Cpu, Network, Box, Wifi, Play, Pause, Trash2, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const initialJobs = [
    { id: 1, name: "Fine-tune Q4_K_M", progress: 67, status: "Training", time: "2h 45m" },
    { id: 2, name: "Dataset Pre-proc V2", progress: 100, status: "Completed", time: "45m" },
    { id: 3, name: "RLHF Reward Model", progress: 0, status: "Queued", time: "Pending" },
];

export const NeuralNetsView = () => {
    const [jobs, setJobs] = useState(() => {
        const saved = localStorage.getItem("aether-jobs");
        return saved ? JSON.parse(saved) : initialJobs;
    });

    // Persistence
    useEffect(() => {
        localStorage.setItem("aether-jobs", JSON.stringify(jobs));
    }, [jobs]);

    // Simulation Loop
    useEffect(() => {
        const interval = setInterval(() => {
            setJobs((currentJobs: any[]) =>
                currentJobs.map((job: any) => {
                    if (job.status !== "Training") return job;

                    const increment = Math.random() * 2;
                    const newProgress = Math.min(100, job.progress + increment);

                    if (newProgress >= 100) {
                        return { ...job, progress: 100, status: "Completed", time: "Done" };
                    }

                    return { ...job, progress: newProgress };
                })
            );
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const addJob = () => {
        const name = prompt("Enter model training job name:");
        if (!name) return;

        const newJob = {
            id: Date.now(),
            name,
            progress: 0,
            status: "Queued",
            time: "Pending"
        };
        setJobs([...jobs, newJob]);
    };

    const toggleJobStatus = (id: number) => {
        setJobs(jobs.map((job: any) => {
            if (job.id !== id) return job;

            if (job.status === "Training") return { ...job, status: "Paused" };
            if (job.status === "Paused" || job.status === "Queued") return { ...job, status: "Training" };
            return job;
        }));
    };

    const deleteJob = (id: number) => {
        if (confirm("Abort and delete this training job?")) {
            setJobs(jobs.filter((j: any) => j.id !== id));
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Brain className="w-6 h-6 text-purple-400" /> Neural Networks
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">Manage AI models, training pipelines, and inference endpoints.</p>
                </div>

                <button
                    onClick={addJob}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 hover:from-purple-500/30 hover:to-pink-500/30 rounded-lg transition-all border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                >
                    <Plus className="w-4 h-4" />
                    <span>Train New Model</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Model Status */}
                <GlassCard className="col-span-1 lg:col-span-2 space-y-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                        <Brain className="w-32 h-32 text-purple-500 rotate-12" />
                    </div>

                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <Brain className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Cortex-LLM-v4</h3>
                            <p className="text-sm text-purple-200/70">Transformer • 175B Parameters • <span className="text-green-400">Active</span></p>
                        </div>
                        <div className="ml-auto hidden sm:flex items-center gap-2 text-green-400 text-xs font-mono px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                            <Zap className="w-3 h-3 text-green-400 fill-green-400" />
                            INFERENCE ONLINE
                        </div>
                    </div>

                    {/* Model Metrics */}
                    <div className="grid grid-cols-3 gap-4 border-t border-white/5 py-6 relative z-10">
                        <div className="bg-white/5 rounded-lg p-3 text-center border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-muted-foreground text-[10px] uppercase tracking-wider mb-1">Context Window</div>
                            <div className="text-2xl font-mono font-bold">128k <span className="text-sm text-muted-foreground font-normal">tok</span></div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-muted-foreground text-[10px] uppercase tracking-wider mb-1">Avg Latency</div>
                            <div className="text-2xl font-mono font-bold text-green-400">24ms</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-muted-foreground text-[10px] uppercase tracking-wider mb-1">Daily Requests</div>
                            <div className="text-2xl font-mono font-bold text-blue-400">14.2M</div>
                        </div>
                    </div>

                    {/* Visualization Placeholder */}
                    <div className="bg-black/40 rounded-xl p-1 border border-white/5 h-48 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                            {/* Abstract Neural Viz */}
                            <div className="relative w-full h-full">
                                {[...Array(6)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent w-full"
                                        style={{ top: `${15 + i * 15}%`, opacity: 0.2 + i * 0.1 }}
                                    />
                                ))}
                                <div className="absolute inset-0 flex items-center justify-center gap-8">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_10px_#a855f7]" style={{ animationDelay: `${i * 0.2}s` }} />
                                    ))}
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-full h-32 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0" />
                                    <p className="text-xs text-muted-foreground relative z-10 font-mono">Real-time Activation Maps [Stream Paused]</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Queue / Pipelines */}
                <GlassCard className="space-y-4 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold flex items-center gap-2">
                            <GitBranch className="w-4 h-4 text-blue-400" /> Training Pipelines
                        </h3>
                        <span className="text-xs text-muted-foreground">{jobs.filter((j: any) => j.status === 'Training').length} Active Jobs</span>
                    </div>

                    <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar max-h-[400px]">
                        {jobs.length === 0 ? (
                            <p className="text-sm text-muted-foreground text-center py-10">No active training jobs.</p>
                        ) : jobs.map((job: any) => (
                            <div key={job.id} className="bg-white/5 p-3 rounded-lg border border-white/5 hover:bg-white/10 transition-colors group relative">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium group-hover:text-purple-300 transition-colors">{job.name}</span>
                                        <span className="text-[10px] text-muted-foreground">{job.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={cn(
                                            "text-[10px] px-2 py-0.5 rounded-full uppercase font-bold",
                                            job.status === "Completed" ? "bg-green-500/20 text-green-400" :
                                                job.status === "Queued" || job.status === "Paused" ? "bg-gray-500/20 text-gray-400" :
                                                    "bg-purple-500/20 text-purple-400"
                                        )}>{job.status}</span>

                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {job.status !== "Completed" && (
                                                <button
                                                    onClick={() => toggleJobStatus(job.id)}
                                                    className="p-1 rounded hover:bg-white/20 text-white"
                                                    title={job.status === "Training" ? "Pause" : "Start"}
                                                >
                                                    {job.status === "Training" ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                                </button>
                                            )}
                                            <button
                                                onClick={() => deleteJob(job.id)}
                                                className="p-1 rounded hover:bg-red-500/20 text-red-400"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="h-1.5 bg-black/40 rounded-full overflow-hidden">
                                    <div
                                        className={cn(
                                            "h-full rounded-full transition-all duration-1000",
                                            job.status === "Completed" ? "bg-green-500" :
                                                job.status === "Queued" || job.status === "Paused" ? "bg-gray-500" :
                                                    "bg-gradient-to-r from-purple-500 to-pink-500 animate-[shimmer_2s_infinite]"
                                        )}
                                        style={{ width: `${job.progress}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Model Registry List */}
            <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Model Registry</h3>
                    <div className="flex gap-2">
                        <button className="p-1.5 bg-white/5 rounded hover:bg-white/10 text-muted-foreground"><Box className="w-4 h-4" /></button>
                        <button className="p-1.5 bg-transparent rounded hover:bg-white/10 text-muted-foreground"><Activity className="w-4 h-4" /></button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {[
                        { name: "Vision_Transformer_B16", type: "Vision", size: "340MB", ver: "v2.1" },
                        { name: "Audio_Whisper_V3", type: "Audio", size: "1.2GB", ver: "v3.0.1" },
                        { name: "Stable_Diff_XL", type: "Generative", size: "6.4GB", ver: "v0.9.beta" },
                        { name: "Code_Bison_001", type: "Code", size: "4.8GB", ver: "v1.0" },
                        { name: "Text_Ada_002", type: "Text", size: "240MB", ver: "v2.4" },
                        { name: "Embeddings_V3", type: "Utility", size: "120MB", ver: "v3.2" }
                    ].map((model, i) => (
                        <GlassCard key={i} className="flex items-center justify-between p-4 group cursor-pointer border border-white/5 hover:border-purple-500/30 transition-all" hover>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
                                    {model.type === "Vision" ? <EyeIcon className="w-5 h-5" /> :
                                        model.type === "Audio" ? <Wifi className="w-5 h-5" /> :
                                            <Layers className="w-5 h-5" />}
                                </div>
                                <div>
                                    <span className="text-sm font-medium hover:text-purple-400 transition-colors block">{model.name}</span>
                                    <span className="text-[10px] text-muted-foreground">{model.type} • {model.size}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-[10px] text-muted-foreground font-mono">{model.ver}</span>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Helper Icon
const EyeIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
)
