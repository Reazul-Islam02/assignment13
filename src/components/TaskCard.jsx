import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Users, ArrowRight, DollarSign } from "lucide-react";

const TaskCard = ({ task }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="card-premium h-full flex flex-col group p-2"
        >
            <div className="relative h-48 rounded-[20px] overflow-hidden">
                <img
                    src={task.task_image_url || "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop"}
                    alt={task.task_title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[10px] font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5 shadow-xl border border-white/20">
                    <Clock size={12} className="text-indigo-600" />
                    <span>2 days left</span>
                </div>

                <div className="absolute bottom-3 left-3 bg-indigo-600 text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 border border-indigo-500 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <DollarSign size={14} className="animate-pulse" />
                    <span>${task.payable_amount} / TASK</span>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors mb-3">
                    {task.task_title}
                </h3>

                <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
                        <Users size={12} className="text-slate-400" />
                        <span>{task.required_workers} Open</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                        <span className="text-emerald-600">Active</span>
                    </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 group/author">
                        <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white shadow-md shadow-indigo-200 group-hover/author:scale-110 transition-transform">
                            {task.buyer_name ? task.buyer_name.charAt(0).toUpperCase() : 'B'}
                        </div>
                        <span className="text-[11px] text-slate-500 font-bold truncate max-w-[80px]">{task.buyer_name || 'Buyer'}</span>
                    </div>
                    <Link to={`/dashboard/task/${task._id}`} className="px-4 py-2 bg-slate-50 hover:bg-indigo-600 hover:text-white text-indigo-600 rounded-xl text-xs font-black transition-all duration-300 flex items-center gap-2 group/btn">
                        VIEW <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default TaskCard;
