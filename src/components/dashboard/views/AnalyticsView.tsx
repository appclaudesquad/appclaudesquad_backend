import { GlassCard } from "@/components/ui/GlassCard";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Activity, Users, Server, Database } from "lucide-react";

const data = [
    { name: 'Mon', active: 4000, new: 2400, errors: 400 },
    { name: 'Tue', active: 3000, new: 1398, errors: 300 },
    { name: 'Wed', active: 2000, new: 9800, errors: 200 },
    { name: 'Thu', active: 2780, new: 3908, errors: 278 },
    { name: 'Fri', active: 1890, new: 4800, errors: 189 },
    { name: 'Sat', active: 2390, new: 3800, errors: 239 },
    { name: 'Sun', active: 3490, new: 4300, errors: 349 },
];

const pieData = [
    { name: 'US-East', value: 400 },
    { name: 'EU-West', value: 300 },
    { name: 'AP-South', value: 300 },
    { name: 'Other', value: 200 },
];

const COLORS = ['hsl(var(--primary))', '#8884d8', '#82ca9d', '#ffc658'];

export const AnalyticsView = () => {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" /> Platform Analytics
                </h2>
                <div className="flex gap-2 text-xs">
                    <button className="px-3 py-1 bg-primary/20 text-primary border border-primary/20 rounded-full hover:bg-primary/30 transition-colors">Real-time</button>
                    <button className="px-3 py-1 bg-white/5 text-muted-foreground border border-white/10 rounded-full hover:bg-white/10 transition-colors">History</button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <GlassCard className="p-4 flex items-center gap-4" hover>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase">Total Users</p>
                        <p className="text-2xl font-mono font-bold">128.4k</p>
                        <p className="text-xs text-green-400">+12.5% this week</p>
                    </div>
                </GlassCard>
                <GlassCard className="p-4 flex items-center gap-4" hover>
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                        <Server className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase">API Requests</p>
                        <p className="text-2xl font-mono font-bold">4.2M</p>
                        <p className="text-xs text-green-400">+5.2% today</p>
                    </div>
                </GlassCard>
                <GlassCard className="p-4 flex items-center gap-4" hover>
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                        <Database className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase">Storage</p>
                        <p className="text-2xl font-mono font-bold">84 TB</p>
                        <p className="text-xs text-muted-foreground">42% capacity</p>
                    </div>
                </GlassCard>
                <GlassCard className="p-4 flex items-center gap-4" hover>
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400">
                        <Activity className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase">Error Rate</p>
                        <p className="text-2xl font-mono font-bold">0.02%</p>
                        <p className="text-xs text-green-400">-0.01% stable</p>
                    </div>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <GlassCard className="h-[350px] flex flex-col">
                    <h3 className="font-medium mb-4 text-muted-foreground">User Growth vs Churn</h3>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                />
                                <Line type="monotone" dataKey="active" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--primary))" }} activeDot={{ r: 6 }} />
                                <Line type="monotone" dataKey="new" stroke="#8884d8" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                <GlassCard className="h-[350px] flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-medium text-muted-foreground">Traffic Distribution</h3>
                    </div>
                    <div className="flex-1 w-full min-h-0 flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-bold text-foreground">1.2M</span>
                            <span className="text-xs text-muted-foreground">Requests</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-2">
                        {pieData.map((entry, index) => (
                            <div key={entry.name} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </GlassCard>

                <GlassCard className="h-[350px] flex flex-col lg:col-span-2">
                    <h3 className="font-medium mb-4 text-muted-foreground">System Load & Error Correlation</h3>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                                <Bar dataKey="active" name="System Load" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={40} />
                                <Bar dataKey="errors" name="Errors" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};
