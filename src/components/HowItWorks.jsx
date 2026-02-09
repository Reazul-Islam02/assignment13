import { motion } from "framer-motion";
import { UserPlus, Search, CheckCircle, Wallet } from "lucide-react";

const HowItWorks = () => {
    const steps = [
        {
            icon: <UserPlus size={28} />,
            title: "Create Account",
            description: "Sign up for free as a Worker to earn money or as a Buyer to post tasks.",
            color: "bg-blue-100 text-blue-600",
            arrow: true
        },
        {
            icon: <Search size={28} />,
            title: "Browse or Post",
            description: "Workers browse available micro-tasks. Buyers post details required for their jobs.",
            color: "bg-purple-100 text-purple-600",
            arrow: true
        },
        {
            icon: <CheckCircle size={28} />,
            title: "Complete Work",
            description: "Workers complete tasks and submit proof. Buyers review the submissions.",
            color: "bg-indigo-100 text-indigo-600",
            arrow: true
        },
        {
            icon: <Wallet size={28} />,
            title: "Get Paid",
            description: "Once approved, payment is released instantly to the Worker's wallet.",
            color: "bg-green-100 text-green-600",
            arrow: false
        }
    ];

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2 block">Simple Process</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 font-heading">How <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">MicroTasker</span> Works</h2>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Getting started is easy. Whether you need work done or want to earn, our streamlined process ensures efficiency and security.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="relative flex flex-col items-center text-center group"
                        >
                            <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-gray-200 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                                {step.icon}
                            </div>

                            {/* Connector Line for Desktop */}
                            {step.arrow && (
                                <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-slate-200 to-transparent -z-0"></div>
                            )}

                            <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-sm px-2">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
