import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    ListTodo,
    Wallet,
    History,
    UserPlus,
    Users,
    FileText,
    Home,
    LogOut,
    Bell,
    Search,
    Menu,
    Coins,
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { motion, AnimatePresence } from "framer-motion";

const DashboardLayout = () => {
    const { user, logOut } = useContext(AuthContext);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    // TODO: Fetch real role from DB. For development, you can toggle this.
    // const role = "worker"; 
    const role = "buyer"; // Switch to buyer to test buyer pages

    const sidebarLinks = [
        { path: "/dashboard", label: "Overview", icon: <LayoutDashboard size={20} />, roles: ["worker", "buyer", "admin"] },
        { path: "/dashboard/task-list", label: "Task List", icon: <ListTodo size={20} />, roles: ["worker"] },
        { path: "/dashboard/submissions", label: "My Submissions", icon: <FileText size={20} />, roles: ["worker"] },
        { path: "/dashboard/withdrawals", label: "Withdrawals", icon: <Wallet size={20} />, roles: ["worker"] },

        { path: "/dashboard/add-task", label: "Add New Task", icon: <UserPlus size={20} />, roles: ["buyer"] },
        { path: "/dashboard/my-tasks", label: "My Tasks", icon: <ListTodo size={20} />, roles: ["buyer"] },
        { path: "/dashboard/purchase-coin", label: "Purchase Coin", icon: <Coins size={20} />, roles: ["buyer"] },
        { path: "/dashboard/payment-history", label: "Payment History", icon: <History size={20} />, roles: ["buyer"] },

        { path: "/dashboard/manage-users", label: "Manage Users", icon: <Users size={20} />, roles: ["admin"] },
        { path: "/dashboard/manage-tasks", label: "Manage Tasks", icon: <ListTodo size={20} />, roles: ["admin"] },
    ];

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    const toggleCollapse = () => setCollapsed(!collapsed);

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* Mobile Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    width: collapsed ? 80 : 280,
                    x: sidebarOpen ? 0 : -280
                }}
                transition={{ duration: 0.8, type: "spring", bounce: 0 }}
                className={`fixed md:sticky top-0 h-screen bg-white border-r border-slate-200 flex flex-col z-50 shadow-sm ${
                    // Handle mobile positioning separately via class toggling if needed, but framer motion handles x 
                    // We need a media query aware prop or keep it simple.
                    // For now, on mobile, we can let it slide in full width or fixed width.
                    ""
                    } md:translate-x-0`}
                style={{
                    x: typeof window !== 'undefined' && window.innerWidth < 768 ? (sidebarOpen ? 0 : -280) : 0
                }}
            >
                <div className={`p-6 flex items-center ${collapsed ? "justify-center" : "justify-between"}`}>
                    <Link to="/" className={`flex items-center gap-3 group ${collapsed ? "justify-center" : ""}`}>
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                            M
                        </div>
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="overflow-hidden whitespace-nowrap"
                            >
                                <h2 className="text-xl font-bold text-slate-800 tracking-tight font-heading">Micro<span className="text-indigo-600">Tasker</span></h2>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{role} Workspace</p>
                            </motion.div>
                        )}
                    </Link>
                    {/* Only show toggle on desktop */}
                    <button onClick={toggleCollapse} className="hidden md:flex p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>

                {/* User Profile Snippet */}
                <div className={`px-4 mb-6 ${collapsed ? "flex justify-center" : ""}`}>
                    <div className={`bg-slate-50 rounded-2xl border border-slate-100 flex items-center ${collapsed ? "p-2 justify-center" : "p-3 gap-3"}`}>
                        <div className="avatar placeholder">
                            <div className="bg-indigo-100 text-indigo-600 rounded-full w-10 h-10 ring ring-white ring-offset-2 ring-offset-slate-50">
                                <img src={user?.photoURL} alt="User" />
                            </div>
                        </div>
                        {!collapsed && (
                            <div className="flex-1 min-w-0 overflow-hidden">
                                <h4 className="font-bold text-sm text-slate-800 truncate">{user?.displayName}</h4>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                                    <p className="text-xs text-slate-500 font-medium whitespace-nowrap">120 Coins</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
                    {sidebarLinks.filter(link => link.roles.includes(role)).map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end
                            onClick={() => setSidebarOpen(false)}
                            title={collapsed ? link.label : ""}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all relative group overflow-hidden ${isActive
                                    ? "bg-indigo-50 text-indigo-600"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"
                                } ${collapsed ? "justify-center" : ""}`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span className={`transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"} relative z-10`}>
                                        {link.icon}
                                    </span>
                                    {!collapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            className="whitespace-nowrap relative z-10"
                                        >
                                            {link.label}
                                        </motion.span>
                                    )}
                                    {isActive && !collapsed && (
                                        <motion.div
                                            layoutId="active-nav-indicator"
                                            className="absolute right-0 w-1 h-8 rounded-l-full bg-indigo-600"
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100 space-y-2">
                    <NavLink to="/" className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all ${collapsed ? "justify-center" : ""}`} title="Back Home">
                        <Home size={20} /> {!collapsed && "Back Home"}
                    </NavLink>
                    <button onClick={() => logOut()} className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all ${collapsed ? "justify-center" : ""}`} title="Sign Out">
                        <LogOut size={20} /> {!collapsed && "Sign Out"}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 bg-slate-50/50">
                {/* Dashboard Header */}
                <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-30 px-4 sm:px-8 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                        <button onClick={toggleSidebar} className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                            <Menu size={24} />
                        </button>
                        <div className="hidden md:flex items-center text-slate-400 text-sm font-medium">
                            <span className="hover:text-indigo-600 transition-colors cursor-pointer">Dashboard</span>
                            <span className="mx-2 text-slate-300">/</span>
                            <span className="text-slate-800 capitalize font-semibold">{location.pathname.split('/').pop().replace('-', ' ') || 'Overview'}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6">
                        <div className="relative hidden sm:block group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm font-medium text-slate-700 w-64 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none placeholder:text-slate-400"
                            />
                        </div>
                        <button className="relative p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all group">
                            <Bell size={20} className="group-hover:animate-swing" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-2 ring-transparent group-hover:ring-red-100 transition-all"></span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-8 overflow-y-auto w-full max-w-7xl mx-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
