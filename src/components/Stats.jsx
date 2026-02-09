import { motion } from "framer-motion";
import { Users, CheckCircle, DollarSign, Globe } from "lucide-react";

const Stats = () => {
    const stats = [
        { icon: <Users size={32} />, value: "50k+", label: "Active Users", color: "text-blue-500", bg: "bg-blue-100" },
        { icon: <CheckCircle size={32} />, value: "1.2M", label: "Tasks Completed", color: "text-green-500", bg: "bg-green-100" },
        { icon: <DollarSign size={32} />, value: "$500k+", label: "Paid Out", color: "text-yellow-500", bg: "bg-yellow-100" },
        { icon: <Globe size={32} />, value: "120+", label: "Countries", color: "text-purple-500", bg: "bg-purple-100" },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.5, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                            className="text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors"
                        >
                            <div className={`w-16 h-16 mx-auto ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4 shadow-sm`}>
                                {stat.icon}
                            </div>
                            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-1">{stat.value}</h3>
                            <p className="text-slate-500 font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
