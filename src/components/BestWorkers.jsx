import { motion } from "framer-motion";
import { Award, Coins } from "lucide-react";

const BestWorkers = () => {
    // Mock Data - In real app, fetch from API
    const topWorkers = [
        { id: 1, name: "Sarah J.", coins: 5400, image: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
        { id: 2, name: "Michael C.", coins: 4850, image: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
        { id: 3, name: "Jessica L.", coins: 4200, image: "https://i.pravatar.cc/150?u=a04258114e29026302d" },
        { id: 4, name: "David K.", coins: 3900, image: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
        { id: 5, name: "Emily R.", coins: 3500, image: "https://i.pravatar.cc/150?u=a04258a2462d826712d" },
        { id: 6, name: "Chris T.", coins: 3100, image: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
    ];

    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold mb-4 text-slate-900">Top Performing <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Workers</span></h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Meet our most dedicated contributors who are earnings big by completing tasks accurately and on time.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {topWorkers.map((worker, index) => (
                        <motion.div
                            key={worker.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -8 }}
                            className="card-premium group"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity z-0 scale-150">
                                <Award size={100} className="text-indigo-600" />
                            </div>

                            <div className="p-8 flex flex-col items-center text-center relative z-10">
                                <div className="relative mb-6">
                                    <div className="avatar">
                                        <div className="w-28 h-28 rounded-full ring-4 ring-indigo-50 border-4 border-white shadow-xl">
                                            <img src={worker.image} alt={worker.name} />
                                        </div>
                                    </div>
                                    {index < 3 && (
                                        <div className={`absolute -top-1 -right-1 w-9 h-9 flex items-center justify-center rounded-full font-bold text-white shadow-lg border-2 border-white ${index === 0 ? 'bg-gradient-to-tr from-yellow-400 to-amber-500' : index === 1 ? 'bg-gradient-to-tr from-slate-300 to-slate-500' : 'bg-gradient-to-tr from-amber-600 to-orange-800'}`}>
                                            {index + 1}
                                        </div>
                                    )}
                                </div>

                                <h3 className="text-2xl font-bold text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors uppercase">{worker.name}</h3>

                                <div className="flex items-center gap-2 mt-4 px-5 py-2.5 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                    <Coins size={20} className="text-amber-500 group-hover:text-white" />
                                    <span className="text-lg font-extrabold tracking-tight">{worker.coins} <span className="text-xs font-bold uppercase opacity-70">Coins</span></span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BestWorkers;
