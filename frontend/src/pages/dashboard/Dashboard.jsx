import { useEffect, useState } from 'react';
import api from '../../services/api';
import { DollarSign, ShoppingBag, AlertTriangle, TrendingUp } from 'lucide-react';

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
            const { data } = await api.get('/billing/stats');
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch stats', error);
        }
    };

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
                <div className={`p-2 rounded-lg ${color} bg-opacity-20`}>
                    <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
                </div>
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
                <p className="text-gray-400">Welcome to your daily insights</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats.totalSales?.toLocaleString()}`}
                    icon={DollarSign}
                    color="bg-green-500 text-green-500"
                />
                <StatCard
                    title="Today's Revenue"
                    value={`₹${stats.todaySales?.toLocaleString()}`}
                    icon={TrendingUp}
                    color="bg-blue-500 text-blue-500"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    color="bg-purple-500 text-purple-500"
                />
                {/* Placeholder for stock alert */}
                <StatCard
                    title="Low Stock Items"
                    value="-"
                    icon={AlertTriangle}
                    color="bg-yellow-500 text-yellow-500"
                />
            </div>

            {/* Quick Action Area ??? */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 h-64 flex items-center justify-center text-gray-500">
                    Chart Placeholder
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 h-64 flex items-center justify-center text-gray-500">
                    Recent Activity Placeholder
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
