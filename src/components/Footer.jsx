import { Facebook, Twitter, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-slate-400 pt-24 pb-12 border-t border-slate-900">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Info */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-2xl shadow-indigo-600/30">
                                M
                            </div>
                            <span className="text-2xl font-black text-white tracking-tight">
                                Micro<span className="text-indigo-400">Tasker</span>
                            </span>
                        </div>
                        <p className="text-slate-500 leading-relaxed font-medium">
                            The world's leading micro-task marketplace where businesses connect with a global workforce to get things done, faster.
                        </p>
                        <div className="flex gap-3">
                            {[Facebook, Twitter, Github, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20 transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-widest mb-8">Platform</h4>
                        <ul className="space-y-4 font-bold text-sm">
                            {["Home", "Browse Tasks", "Leaderboard", "How it Works"].map((item, i) => (
                                <li key={i}><a href="#" className="hover:text-indigo-400 hover:pl-2 transition-all duration-300">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-widest mb-8">Resources</h4>
                        <ul className="space-y-4 font-bold text-sm">
                            {["Help Center", "Community", "Privacy", "Terms"].map((item, i) => (
                                <li key={i}><a href="#" className="hover:text-indigo-400 hover:pl-2 transition-all duration-300">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-widest mb-8">Contact</h4>
                        <ul className="space-y-6 text-sm font-bold">
                            <li className="flex items-start gap-4">
                                <MapPin className="text-indigo-500 shrink-0" size={20} />
                                <span className="text-slate-500">123 Workspace Ave, Floor 4<br />San Francisco, CA 94103</span>
                            </li>
                            <li className="flex items-center gap-4 text-white">
                                <Mail className="text-indigo-500 shrink-0" size={20} />
                                <span>support@mtasker.io</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-600">
                        © {new Date().getFullYear()} MicroTasker Global. Built with Passion.
                    </p>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-600">
                        <a href="#" className="hover:text-indigo-400 transition-colors">Security</a>
                        <a href="#" className="hover:text-indigo-400 transition-colors">Status</a>
                        <a href="#" className="hover:text-indigo-400 transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
