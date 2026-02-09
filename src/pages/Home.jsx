import Hero from "../components/Hero";
import BestWorkers from "../components/BestWorkers";
import Testimonials from "../components/Testimonials";
import Stats from "../components/Stats";
import HowItWorks from "../components/HowItWorks";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Home = () => {
    return (
        <div className="space-y-0 pb-20 bg-slate-50">
            <Hero />

            {/* Stats Section with subtle background */}
            <div className="bg-white">
                <Stats />
            </div>

            {/* How It Works Section */}
            <HowItWorks />

            {/* Best Workers Section */}
            <BestWorkers />

            {/* Testimonials Section with background pattern */}
            <div className="relative overflow-hidden bg-slate-100">
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: `radial-gradient(#4b5563 1px, transparent 1px)`, backgroundSize: `24px 24px` }}></div>
                <Testimonials />
            </div>

            {/* Call to Action Section */}
            <section className="relative py-24 px-4 overflow-hidden">
                <div className="container mx-auto">
                    <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-indigo-900/40 transform hover:scale-[1.01] transition-transform duration-500">
                        {/* Abstract Shapes */}
                        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
                            <svg className="absolute top-0 right-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                            </svg>
                        </div>

                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading tracking-tight leading-tight">Ready to Start Earning on Your Terms?</h2>
                            <p className="text-indigo-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
                                Join thousands of others who are making money daily. Whether you have 10 minutes or 10 hours, there's always work available.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-5 justify-center pt-4">
                                <Link to="/register" className="px-8 py-4 bg-white text-indigo-700 font-bold rounded-xl shadow-xl hover:shadow-2xl hover:bg-slate-50 transition-all transform hover:-translate-y-1 text-lg flex items-center justify-center gap-2 group">
                                    Create Free Account
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link to="/login" className="px-8 py-4 bg-indigo-800/50 backdrop-blur-sm border border-indigo-500/30 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-800/70 transition-all transform hover:-translate-y-1 text-lg">
                                    Member Login
                                </Link>
                            </div>
                            <p className="text-indigo-200 text-sm mt-6 font-medium">No credit card required • Instant setup • Secure payments</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
