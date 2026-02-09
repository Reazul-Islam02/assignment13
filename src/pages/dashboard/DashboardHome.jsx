import { ArrowUpRight, ArrowDownRight, DollarSign, Clock, Users, Activity } from "lucide-react";
import { motion } from "framer-motion";

const DashboardHome = () => {
    // Mock Data
    const stats = [
        { title: "Total Earnings", value: "$850.50", change: "+12.5%", isPositive: true, icon: <DollarSign className="text-emerald-600" size={24} />, bg: "bg-emerald-100" },
        { title: "Pending Tasks", value: "12", change: "-2.4%", isPositive: false, icon: <Clock className="text-amber-600" size={24} />, bg: "bg-amber-100" },
        { title: "Completion Rate", value: "98%", change: "+4.1%", isPositive: true, icon: <Activity className="text-indigo-600" size={24} />, bg: "bg-indigo-100" },
        { title: "Total Referrals", value: "24", change: "+8.2%", isPositive: true, icon: <Users className="text-blue-600" size={24} />, bg: "bg-blue-100" },
    ];

    const activities = [
        { id: 1, title: "Survey Completion", time: "2 hours ago", amount: "+$5.00", status: "Completed" },
        { id: 2, title: "Data Entry Task", time: "5 hours ago", amount: "+$12.50", status: "Completed" },
        { id: 3, title: "Website Testing", time: "1 day ago", amount: "$0.00", status: "Pending" },
        { id: 4, title: "Withdrawal Request", time: "2 days ago", amount: "-$50.00", status: "Processing" },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
                <h1 className="text-3xl font-bold mb-2">Welcome Back, User! 👋</h1>
                <p className="text-indigo-100">Here's what's happening with your projects today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        className="card-premium p-6 group"
                    >
                        <div className="flex justify-between items-start mb-5">
                            <div className={`p-3 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform duration-500`}>
                                {stat.icon}
                            </div>
                            <div className={`flex items-center text-[10px] font-bold px-2.5 py-1 rounded-lg ${stat.isPositive ? "bg-emerald-50 text-emerald-600 border border-emerald-100/50" : "bg-red-50 text-red-600 border border-red-100/50"}`}>
                                {stat.isPositive ? <ArrowUpRight size={12} className="mr-1" /> : <ArrowDownRight size={12} className="mr-1" />}
                                {stat.change}
                            </div>
                        </div>
                        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1.5">{stat.title}</h3>
                        <div className="flex items-baseline gap-2">
                            <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}</p>
                            <span className="text-slate-400 text-xs font-medium">vs last month</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Analytics Chart Placeholder (CSS Only) */}
                <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="font-bold text-lg text-slate-800">Weekly Activity</h3>
                        <select className="select select-bordered select-sm rounded-lg bg-slate-50">
                            <option>This Week</option>
                            <option>Last Week</option>
                        </select>
                    </div>

                    <div className="h-64 flex items-end justify-between gap-2 px-4">
                        {[40, 70, 45, 90, 65, 85, 55].map((height, i) => (
                            <div key={i} className="w-full flex flex-col items-center gap-2 group">
                                <div
                                    className="w-full bg-slate-100 rounded-t-xl relative overflow-hidden group-hover:bg-indigo-50 transition-colors"
                                    style={{ height: '100%' }}
                                >
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${height}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="absolute bottom-0 w-full bg-indigo-500 rounded-t-xl group-hover:bg-indigo-600 transition-colors"
                                    />
                                </div>
                                <span className="text-xs text-slate-400 font-medium">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity List */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg text-slate-800 mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                        {activities.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                        <Activity size={18} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-800">{activity.title}</h4>
                                        <p className="text-xs text-slate-400">{activity.time}</p>
                                    </div>
                                </div>
                                <div className={`text-right ${activity.amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-800'}`}>
                                    <p className="text-sm font-bold">{activity.amount}</p>
                                    <p className={`text-[10px] uppercase font-bold ${activity.status === 'Completed' ? 'text-emerald-500' :
                                        activity.status === 'Processing' ? 'text-amber-500' : 'text-slate-400'
                                        }`}>{activity.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                        View All Activity
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
