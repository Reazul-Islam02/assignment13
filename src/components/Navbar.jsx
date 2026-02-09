import { Link, NavLink } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { Menu, X, Coins, LogOut, User, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogOut = () => {
        logOut()
            .then(() => { })
            .catch(error => console.log(error));
    }

    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/tasks", label: "Find Work" },
    ];

    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm py-2" : "bg-transparent py-5"}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-12">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group shrink-0">
                    <div className="relative">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-600/20 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                            M
                        </div>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        Micro<span className="text-indigo-600">Tasker</span>
                    </span>
                </Link>

                {/* Desktop Nav - Middle */}
                <div className={`hidden md:flex items-center gap-1 p-1 rounded-2xl transition-all duration-500 ${scrolled ? "bg-slate-100/80 border border-slate-200/50" : "bg-white/10 backdrop-blur-md border border-white/20"}`}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) => `px-5 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${isActive ? "text-indigo-600 bg-white shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <div className="w-px h-4 bg-slate-300 mx-2 opacity-50"></div>
                    <a href="https://github.com/Start-Catch-Up" target="_blank" rel="noopener noreferrer" className="px-5 py-2 text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors">
                        Repo
                    </a>
                </div>

                {/* Right Side */}
                <div className="hidden md:flex items-center gap-4 shrink-0">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="text-right leading-none">
                                <p className="text-xs font-black text-slate-800 tracking-tight uppercase">{user.displayName.split(' ')[0]}</p>
                                <div className="flex items-center justify-end gap-1 mt-1">
                                    <Coins size={12} className="text-amber-500 fill-amber-500" />
                                    <span className="text-[10px] font-black text-amber-600">{user.coins || 0}</span>
                                </div>
                            </div>

                            {/* Click Controlled Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="w-10 h-10 rounded-xl p-0.5 bg-gradient-to-tr from-indigo-500 to-violet-500 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-90 transition-all overflow-hidden border border-white focus:outline-none"
                                >
                                    <img src={user.photoURL} alt="profile" className="w-full h-full object-cover rounded-[10px]" />
                                </button>

                                <AnimatePresence>
                                    {dropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                            className="absolute top-full right-0 mt-4 w-64 bg-white border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] rounded-2xl overflow-hidden z-[50] origin-top-right"
                                        >
                                            <div className="px-5 py-4 bg-slate-50/50 border-b border-slate-100 flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white shadow-sm shrink-0">
                                                    <img src={user.photoURL} className="w-full h-full object-cover" alt="" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-black text-slate-900 truncate">{user.displayName}</p>
                                                    <p className="text-[10px] font-bold text-slate-400 truncate tracking-tight">{user.email}</p>
                                                </div>
                                            </div>
                                            <div className="p-2 space-y-1">
                                                <Link
                                                    to="/dashboard"
                                                    onClick={() => setDropdownOpen(false)}
                                                    className="flex items-center gap-3.5 py-3 px-4 rounded-xl hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 font-bold transition-all active:scale-[0.98]"
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                                                        <LayoutDashboard size={18} />
                                                    </div>
                                                    <span className="text-sm">Dashboard</span>
                                                </Link>
                                                <Link
                                                    to="/dashboard/profile"
                                                    onClick={() => setDropdownOpen(false)}
                                                    className="flex items-center gap-3.5 py-3 px-4 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-indigo-600 font-bold transition-all active:scale-[0.98]"
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                                        <User size={18} />
                                                    </div>
                                                    <span className="text-sm">Profile Settings</span>
                                                </Link>
                                                <div className="h-px bg-slate-100/60 my-1 mx-2"></div>
                                                <button
                                                    onClick={() => { handleLogOut(); setDropdownOpen(false); }}
                                                    className="w-full flex items-center gap-3.5 py-3 px-4 rounded-xl hover:bg-red-50 text-red-500 hover:text-red-600 font-bold transition-all active:scale-[0.98] text-left"
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-500 shrink-0">
                                                        <LogOut size={18} />
                                                    </div>
                                                    <span className="text-sm">Sign Out</span>
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-6">
                            <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors uppercase tracking-widest">Login</Link>
                            <Link to="/register" className="h-11 px-6 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
                                Sign Up Free
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden w-10 h-10 flex items-center justify-center text-slate-700 bg-slate-100 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="md:hidden absolute top-[calc(100%+8px)] left-4 right-4 bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-40"
                    >
                        <div className="p-6 flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="flex items-center justify-between py-4 px-5 rounded-2xl hover:bg-indigo-50 text-slate-700 font-extrabold transition-all group"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.label}
                                    <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white flex items-center justify-center transition-all">
                                        <X size={14} className="rotate-45" />
                                    </div>
                                </Link>
                            ))}

                            {user ? (
                                <div className="mt-4 pt-6 border-t border-slate-100">
                                    <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4 mb-4 border border-slate-100 shadow-inner">
                                        <img src={user.photoURL} alt="profile" className="w-12 h-12 rounded-xl object-cover shadow-sm border border-white" />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-black text-slate-900 truncate">{user.displayName}</p>
                                            <div className="flex items-center gap-1.5 mt-1">
                                                <Coins size={12} className="text-amber-500 fill-amber-500" />
                                                <span className="text-[11px] font-black text-amber-700 bg-amber-100/50 px-2 py-0.5 rounded-full uppercase tracking-tighter">{user.coins || 0} COINS</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Link to="/dashboard" className="w-full py-4 px-5 rounded-2xl hover:bg-indigo-50 text-slate-700 font-extrabold flex items-center gap-3 transition-all" onClick={() => setMobileMenuOpen(false)}>
                                        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600"><LayoutDashboard size={18} /></div>
                                        Dashboard
                                    </Link>
                                    <button onClick={() => { handleLogOut(); setMobileMenuOpen(false); }} className="w-full py-4 px-5 rounded-2xl hover:bg-red-50 text-red-500 font-extrabold flex items-center gap-3 transition-all">
                                        <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-600"><LogOut size={18} /></div>
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-3 mt-4 pt-6 border-t border-slate-100">
                                    <Link to="/login" className="py-4 text-center rounded-2xl font-black text-slate-600 hover:bg-slate-50 border border-slate-100 transition-all font-sans uppercase text-[10px] tracking-widest" onClick={() => setMobileMenuOpen(false)}>Log In</Link>
                                    <Link to="/register" className="py-4 text-center bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-all font-sans uppercase text-[10px] tracking-widest" onClick={() => setMobileMenuOpen(false)}>Join Now</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
