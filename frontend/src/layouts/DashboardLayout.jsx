import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    Users,
    LogOut,
    Menu,
    X,
    Store
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../utils/cn';
import Button from '../components/ui/Button';

const DashboardLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/dashboard', label: 'Overview', icon: LayoutDashboard },
        { path: '/dashboard/pos', label: 'Billing (POS)', icon: ShoppingCart },
        { path: '/dashboard/products', label: 'Inventory', icon: Package },
        { path: '/dashboard/customers', label: 'Customers', icon: Users },
    ];

    if (user?.role === 'admin') {
        navItems.push({ path: '/dashboard/staff', label: 'Staff Utils', icon: Users });
    }

    return (
        <div className="flex h-screen bg-background text-text-primary overflow-hidden font-body">
            {/* Sidebar Overlay for Mobile */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-72 bg-surface/90 backdrop-blur-xl border-r border-white/5 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static",
                isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            )}>
                <div className="flex items-center gap-3 h-20 px-6 border-b border-white/5">
                    <div className="p-2 bg-gradient-to-br from-primary to-primary-hover rounded-lg shadow-lg shadow-primary/20">
                        <Store className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        KiranaPro
                    </span>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="ml-auto lg:hidden text-gray-400 hover:text-white"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-160px)]">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-gray-400 hover:bg-white/5 hover:text-gray-100"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                                )}
                                <Icon size={22} className={cn(
                                    "transition-colors",
                                    isActive ? "text-primary" : "text-gray-500 group-hover:text-gray-300"
                                )} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-white/5 bg-surface/50 backdrop-blur-md">
                    <div className="flex items-center gap-3 px-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border border-white/10 flex items-center justify-center font-bold text-lg shadow-inner">
                            {user?.name?.[0]?.toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                            <p className="text-xs text-primary truncate capitalize font-medium tracking-wide">{user?.role}</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        onClick={handleLogout}
                        className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                        <LogOut size={20} className="mr-2" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 bg-background relative z-0">
                {/* Mobile Header */}
                <header className="lg:hidden flex items-center justify-between h-16 px-4 bg-surface/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-30">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-400 hover:text-white">
                        <Menu size={24} />
                    </button>
                    <span className="text-lg font-bold">KiranaPro</span>
                    <div className="w-8" />
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-auto p-4 lg:p-8 scroll-smooth">
                    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 slide-in-from-bottom-4">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
