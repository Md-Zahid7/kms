import { useEffect, useState } from 'react';
import api from '../../services/api';
import { DollarSign, ShoppingBag, AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalSales: 0,
        todaySales: 0,
        totalOrders: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Mock data fallback if API fails (for development/preview)
            const mockData = { totalSales: 125000, todaySales: 4500, totalOrders: 1240 };
            try {
                const { data } = await api.get('/billing/stats');
                setStats(data || mockData);
            } catch (e) {
                console.warn("API failed, using mock data");
                setStats(mockData);
            }
        } catch (error) {
            console.error('Failed to fetch stats', error);
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Overview</h1>
                    <p className="text-gray-400 mt-1">Welcome back. Here's what's happening in your store today.</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 bg-surface/50 px-4 py-2 rounded-lg border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live Updates
                </div>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats.totalSales?.toLocaleString()}`}
                    icon={DollarSign}
                    trend="+12.5%"
                    color="from-emerald-500 to-teal-500"
                    variants={item}
                />
                <StatCard
                    title="Today's Revenue"
                    value={`₹${stats.todaySales?.toLocaleString()}`}
                    icon={TrendingUp}
                    trend="+5.2%"
                    color="from-blue-500 to-indigo-500"
                    variants={item}
                />
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    trend="+8.1%"
                    color="from-violet-500 to-purple-500"
                    variants={item}
                />
                <StatCard
                    title="Low Stock Items"
                    value="3" /* Placeholder */
                    icon={AlertTriangle}
                    trend="Requires Action"
                    trendColor="text-red-400"
                    color="from-amber-500 to-orange-500"
                    variants={item}
                />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 glass">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" />
                            Sales Analytics
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-80 flex items-center justify-center text-gray-500 bg-surface/30 rounded-lg mx-6 mb-6 border border-white/5 border-dashed">
                        Chart Placeholder (Recharts will go here)
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-white/5 group-hover:border-primary/50 transition-colors">
                                        <ShoppingBag size={18} className="text-gray-400 group-hover:text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">New Order #102{i}</p>
                                        <p className="text-xs text-gray-400">2 mins ago</p>
                                    </div>
                                    <span className="text-sm font-bold text-emerald-400">+₹450</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon: Icon, color, trend, trendColor = "text-emerald-400", variants }) => (
    <motion.div variants={variants}>
        <Card className="relative overflow-hidden border-none shadow-lg group hover:-translate-y-1 transition-transform duration-300">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:opacity-20 transition-opacity`} />

            <CardContent className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-medium text-gray-400">{title}</p>
                        <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
                    </div>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${color} shadow-lg shadow-black/20 text-white`}>
                        <Icon size={20} />
                    </div>
                </div>
                <div className="mt-4 flex items-center text-xs">
                    <span className={`${trendColor} font-medium flex items-center gap-1`}>
                        {trend}
                    </span>
                    <span className="text-gray-500 ml-2">vs last week</span>
                </div>
            </CardContent>
        </Card>
    </motion.div>
);

export default Dashboard;
